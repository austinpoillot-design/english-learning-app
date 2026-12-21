// Edge Function Supabase : ai-chat
// Pip (tuteur IA) — la clé Gemini vit ici, côté serveur, jamais dans le front.
//
// Déploiement (dashboard Supabase) :
//   1. Edge Functions > Create a new function > "ai-chat" (ou Create via editor)
//   2. Coller ce fichier comme code de la fonction
//   3. Secrets de la fonction : ajouter GEMINI_API_KEY = <clé Google AI Studio>
//   4. Déployer. L'app appelle POST /functions/v1/ai-chat avec le JWT de session.

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(obj: unknown, status = 200): Response {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });
}

interface ChatMessage {
  role: string;
  content: string;
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }

  try {
    const authHeader = req.headers.get("Authorization") || "";
    if (!authHeader.startsWith("Bearer ")) {
      return json({ error: "unauthorized" }, 401);
    }

    // Vérifie le JWT de l'utilisateur auprès de Supabase Auth
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { Authorization: authHeader, apikey: anonKey },
    });
    if (!userRes.ok) {
      return json({ error: "unauthorized" }, 401);
    }
    const user = await userRes.json();
    if (!user || !user.id) {
      return json({ error: "unauthorized" }, 401);
    }

    const geminiKey = Deno.env.get("GEMINI_API_KEY");
    if (!geminiKey) {
      return json({ error: "no-server-key", detail: "GEMINI_API_KEY absente des secrets de la fonction" }, 500);
    }

    const payload = await req.json().catch(() => null);
    const messages: ChatMessage[] = Array.isArray(payload?.messages) ? payload.messages : [];
    if (!messages.length) {
      return json({ error: "bad-request" }, 400);
    }

    const system = messages
      .filter((m) => m.role === "system")
      .map((m) => String(m.content ?? ""))
      .join("\n");
    const contents = messages
      .filter((m) => m.role !== "system" && m.content)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m.content) }],
      }));

    const models = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-flash-lite-latest"];
    let lastError = "aucun modèle disponible";

    for (const model of models) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents,
            ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
            generationConfig: { maxOutputTokens: 800, temperature: 0.6 },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const parts = data?.candidates?.[0]?.content?.parts ?? [];
        const text = parts.map((p: { text?: string }) => p.text ?? "").join("").trim();
        if (text) {
          return json({ reply: text });
        }
        lastError = "réponse vide";
        continue;
      }

      if (res.status === 429) {
        return json({ error: "rate-limit" }, 429);
      }
      lastError = `HTTP ${res.status}`;
    }

    return json({ error: "api", detail: lastError }, 502);
  } catch (e) {
    return json({ error: "server", detail: String((e as Error)?.message ?? e) }, 500);
  }
});
