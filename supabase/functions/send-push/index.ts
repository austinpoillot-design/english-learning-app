// Edge Function Supabase : send-push
// Envoie des notifications push aux élèves (web push / VAPID).
// La clé VAPID publique est lue dans la table app_settings (clé "vapid_public"),
// la clé VAPID PRIVÉE vit ici, dans les secrets de la fonction — jamais dans le front.
//
// Déploiement (dashboard Supabase) :
//   1. Edge Functions > Create a new function > la nommer "send-push"
//   2. Coller ce fichier comme code de la fonction, déployer
//   3. Secrets de la fonction : ajouter VAPID_PRIVATE_KEY = <clé privée générée dans le dashboard>
//
// Appel (depuis le dashboard admin uniquement) :
//   POST /functions/v1/send-push  { title, body, user_id? }
//   Header : Authorization: Bearer <access_token de l'admin>

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const ADMIN_EMAIL = "austin.poillot@icloud.com";
const VAPID_SUBJECT = "mailto:austin.poillot@icloud.com";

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

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }

  const authHeader = req.headers.get("Authorization") || "";
  if (!authHeader.startsWith("Bearer ")) {
    return json({ error: "Connexion requise." }, 401);
  }

  const supabaseAnon = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } }
  );
  const { data: userData } = await supabaseAnon.auth.getUser();
  const user = userData && userData.user;
  if (!user || (user.email || "").toLowerCase() !== ADMIN_EMAIL) {
    return json({ error: "Accès réservé au compte admin." }, 403);
  }

  let payload: { title?: string; body?: string; user_id?: string };
  try {
    payload = await req.json();
  } catch (_e) {
    return json({ error: "JSON invalide." }, 400);
  }
  const title = String(payload.title || "Learn English").slice(0, 80);
  const body = String(payload.body || "").slice(0, 240);
  const targetUserId = payload.user_id ? String(payload.user_id) : null;
  if (!body) return json({ error: "Le message est vide." }, 400);

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  const { data: setting } = await admin
    .from("app_settings")
    .select("value")
    .eq("key", "vapid_public")
    .maybeSingle();
  const publicKey =
    setting && typeof setting.value === "string" ? setting.value : null;
  if (!publicKey) {
    return json({ error: "Clé VAPID publique manquante : génère les clés dans le dashboard (onglet 🔔 Annonces)." }, 400);
  }
  const privateKey = Deno.env.get("VAPID_PRIVATE_KEY");
  if (!privateKey) {
    return json({ error: "Secret VAPID_PRIVATE_KEY manquant : ajoute-le dans les secrets de cette fonction." }, 400);
  }
  webpush.setVapidDetails(VAPID_SUBJECT, publicKey, privateKey);

  let query = admin.from("push_subscriptions").select("*");
  if (targetUserId) query = query.eq("user_id", targetUserId);
  const { data: subs, error: subError } = await query;
  if (subError) return json({ error: subError.message }, 500);
  if (!subs || subs.length === 0) {
    return json({ sent: 0, failed: 0, deleted: 0, message: "Aucun appareil abonné pour le moment." });
  }

  let sent = 0;
  let failed = 0;
  const gone: string[] = [];
  for (const s of subs) {
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify({ title, body })
      );
      sent++;
    } catch (e) {
      failed++;
      const status = (e as { statusCode?: number }).statusCode;
      if (status === 404 || status === 410) gone.push(s.user_id);
    }
  }
  for (const uid of gone) {
    await admin.from("push_subscriptions").delete().eq("user_id", uid);
  }

  return json({ sent, failed, deleted: gone.length, total: subs.length });
});
