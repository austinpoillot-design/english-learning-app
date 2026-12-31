// Edge Function Supabase : daily-push
// Notifications régulières personnalisées : appelée par cron (toutes les 15 min),
// envoie les règles dont l'heure est atteinte, avec des messages adaptés à chaque élève.
//
// Déploiement (dashboard Supabase) :
//   1. Edge Functions > Create a new function > la nommer "daily-push"
//   2. Coller ce fichier comme code de la fonction, déployer
//   3. Aucun secret supplémentaire (utilise SUPABASE_SERVICE_ROLE_KEY fourni par Supabase)
//
// Appels autorisés :
//   - Cron Supabase : Authorization: Bearer <SERVICE_ROLE_KEY>
//   - Dashboard admin (test) : Authorization: Bearer <access_token admin>, body { rule_id }
//     → envoie immédiatement cette règle sans attendre son heure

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

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function parisNow(): Date {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Paris" }));
}

function personalize(template: string, d: Record<string, unknown>): string {
  return String(template || "")
    .replaceAll("{pseudo}", String((d.pseudo as string) || (d.profile as Record<string, unknown>)?.pseudo as string || "champion"))
    .replaceAll("{xp}", String(d.xp ?? 0))
    .replaceAll("{streak}", String(d.streak ?? 0))
    .replaceAll("{level}", String(d.level ?? "A1"));
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }

  const authHeader = req.headers.get("Authorization") || "";
  const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const vapidPrivate = Deno.env.get("VAPID_PRIVATE_KEY") || "";
  const isCron =
    (serviceRole !== "" && authHeader === `Bearer ${serviceRole}`) ||
    (vapidPrivate !== "" && authHeader === `Bearer ${vapidPrivate}`);

  let isAdmin = false;
  if (!isCron) {
    const anon = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: ud } = await anon.auth.getUser();
    isAdmin = !!ud?.user && (ud.user.email || "").toLowerCase() === ADMIN_EMAIL;
  }
  if (!isCron && !isAdmin) {
    return json({ error: "Accès réservé au cron ou au compte admin." }, 403);
  }

  let body: { rule_id?: string } = {};
  try {
    body = await req.json();
  } catch (_e) {}
  const forceRuleId = body.rule_id ? String(body.rule_id) : null;

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, serviceRole);

  const { data: setting } = await admin.from("app_settings").select("value").eq("key", "vapid_public").maybeSingle();
  const publicKey = setting && typeof setting.value === "string" ? setting.value : null;
  if (!publicKey) return json({ error: "Clé VAPID publique manquante (onglet 🔔 Annonces du dashboard)." }, 400);
  const privateKey = Deno.env.get("VAPID_PRIVATE_KEY");
  if (!privateKey) return json({ error: "Secret VAPID_PRIVATE_KEY manquant." }, 400);
  webpush.setVapidDetails(VAPID_SUBJECT, publicKey, privateKey);

  const now = parisNow();
  const hh = now.getHours();
  const mm = now.getMinutes();
  const today = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;

  const { data: rules, error: rulesError } = await admin
    .from("notification_rules")
    .select("*")
    .eq("enabled", true);
  if (rulesError) return json({ error: rulesError.message }, 500);

  const { data: rows } = await admin.from("progress").select("user_id, data, updated_at");
  const allRows = rows || [];

  let totalSent = 0;
  const results: Array<{ rule: string; sent: number }> = [];

  for (const rule of rules || []) {
    if (forceRuleId && rule.id !== forceRuleId) continue;

    if (!forceRuleId) {
      const parts = String(rule.send_time || "").split(":");
      const rh = Number(parts[0]);
      const rm = Number(parts[1]);
      if (isNaN(rh) || isNaN(rm)) continue;
      if (rh !== hh || Math.abs(rm - mm) > 7) continue;
      const { data: logged } = await admin
        .from("notification_log")
        .select("id")
        .eq("rule_id", rule.id)
        .eq("sent_on", today)
        .maybeSingle();
      if (logged) continue;
    }

    const minDays = Number(rule.min_days) || 3;
    const targets = allRows.filter((r: Record<string, unknown>) => {
      const d = (r.data || {}) as Record<string, unknown>;
      if (rule.target === "inactive") {
        const tUpdated = r.updated_at ? Date.parse(String(r.updated_at)) : 0;
        const tActive = d.lastActiveDay ? Date.parse(`${d.lastActiveDay}T12:00:00Z`) : 0;
        const last = Math.max(tUpdated, tActive);
        return last < Date.now() - minDays * 86400000;
      }
      if (rule.target === "active") {
        const tUpdated = r.updated_at ? Date.parse(String(r.updated_at)) : 0;
        const tActive = d.lastActiveDay ? Date.parse(`${d.lastActiveDay}T12:00:00Z`) : 0;
        return Math.max(tUpdated, tActive) >= Date.now() - 86400000;
      }
      if (rule.target === "streak") return Number(d.streak || 0) >= (Number(rule.min_streak) || 1);
      if (rule.target === "level") return d.level === rule.level;
      return true;
    });

    let sent = 0;
    for (const r of targets) {
      const d = (r.data || {}) as Record<string, unknown>;
      const title = personalize(rule.title || "Learn English", d);
      const text = personalize(rule.body || "", d);
      if (!text) continue;
      const { data: subs } = await admin.from("push_subscriptions").select("*").eq("user_id", r.user_id);
      for (const s of subs || []) {
        try {
          await webpush.sendNotification(
            { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
            JSON.stringify({ title, body: text })
          );
          sent++;
        } catch (e) {
          const status = (e as { statusCode?: number }).statusCode;
          if (status === 404 || status === 410) {
            await admin.from("push_subscriptions").delete().eq("user_id", r.user_id);
          }
        }
      }
    }

    if (!forceRuleId) {
      await admin.from("notification_log").insert({ rule_id: rule.id, sent_on: today, sent_count: sent });
    }
    totalSent += sent;
    results.push({ rule: rule.name || rule.id, sent });
  }

  return json({ totalSent, results });
});
