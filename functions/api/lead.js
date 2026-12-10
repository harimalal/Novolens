// Cloudflare Pages Function : reçoit le formulaire du site et crée une ligne dans la base Notion « Leads NOVOLENS ».
// Variables à définir dans Cloudflare Pages (Settings > Variables) :
//   NOTION_TOKEN        (secret)  jeton de l'intégration Notion
//   NOTION_DATABASE_ID  (texte)   identifiant de la base (facultatif, valeur par défaut ci-dessous)
const DEFAULT_DB = "43221217-1e44-8189-93e8-f87eb007118a";
const OBJECTIFS = ["Remplir mon agenda de RDV qualifiés", "Ouvrir un nouveau marché", "Tester la prospection externalisée", "Autre"];
const clip = (v, n = 200) => String(v == null ? "" : v).trim().slice(0, n);
const txt = (v) => ({ rich_text: v ? [{ text: { content: v } }] : [] });
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function onRequestPost({ request, env }) {
  if (!env.NOTION_TOKEN) return json({ ok: false, error: "not_configured" }, 503);
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ ok: false, error: "forbidden" }, 403);
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, error: "bad_json" }, 400); }
  if (clip(d.website)) return json({ ok: true }); // champ piège pour les robots

  const prenom = clip(d.prenom), nomBrut = clip(d.nom);
  const nom = [prenom, nomBrut].filter(Boolean).join(" ") || nomBrut;
  const mail = clip(d.mail || d.email), tel = clip(d.tel || d.telephone, 40), soc = clip(d.soc || d.societe);
  if (!nom || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail) || tel.replace(/\D/g, "").length < 9)
    return json({ ok: false, error: "invalid" }, 422);

  const page = (clip(d.page) || "").startsWith("/rdv") ? "Page /rdv/" : "Page Contact";
  const obj = OBJECTIFS.includes(clip(d.obj)) ? clip(d.obj) : null;
  const props = {
    "Nom": { title: [{ text: { content: nom } }] },
    "Prénom": txt(prenom),
    "Fonction": txt(clip(d.fonction)),
    "Société": txt(soc),
    "E-mail": { email: mail },
    "Téléphone": { phone_number: tel },
    "Source": { select: { name: page } },
    "Variante CTA": txt(clip(d.cta_variant, 60)),
    "UTM source": txt(clip(d.utm_source, 100)),
    "UTM campaign": txt(clip(d.utm_campaign, 100)),
  };
  if (obj) props["Objectif"] = { select: { name: obj } };

  const r = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: { "Authorization": "Bearer " + env.NOTION_TOKEN, "Notion-Version": "2022-06-28", "Content-Type": "application/json" },
    body: JSON.stringify({ parent: { database_id: env.NOTION_DATABASE_ID || DEFAULT_DB }, properties: props }),
  });
  if (!r.ok) return json({ ok: false, error: "notion_" + r.status }, 502);
  return json({ ok: true });
}
export const onRequestGet = () => json({ ok: false }, 405);
