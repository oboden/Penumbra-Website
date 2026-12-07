// Cloudflare Pages Function: POST /api/enquiry
// Needs (Pages > Settings): TURNSTILE_SECRET_KEY, RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL,
// SHEETS_WEBHOOK_URL (secrets) and an R2 binding named UPLOADS.
interface Env {
  TURNSTILE_SECRET_KEY?: string; RESEND_API_KEY: string; ENQUIRY_TO_EMAIL: string; ENQUIRY_FROM_EMAIL?: string;
  SHEETS_WEBHOOK_URL?: string; UPLOADS?: R2Bucket;
}
const MAX_TOTAL = 20 * 1024 * 1024;
const ALLOWED = /\.(pdf|jpe?g|png|dwg)$/i;
const FIELDS = ["name","email","phone","contact_method","country","location","project_type","service","property_status","project_stage","size","timeline","budget","brief","heard"];
const REQUIRED = ["name","email","phone","contact_method","country","location","project_type","service","brief","consent"];
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const form = await request.formData();
  if (form.get("company_website")) return new Response("ok"); // honeypot: silently drop bots
  for (const k of REQUIRED) if (!String(form.get(k) ?? "").trim()) return new Response(`Missing ${k}`, { status: 400 });

  if (env.TURNSTILE_SECRET_KEY) {
    const token = String(form.get("cf-turnstile-response") ?? "");
    const v = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: request.headers.get("CF-Connecting-IP") ?? "" }),
    }).then((r) => r.json() as Promise<{ success: boolean }>);
    if (!v.success) return new Response("Spam check failed", { status: 400 });
  }

  const data: Record<string, string> = {};
  for (const k of FIELDS) data[k] = String(form.get(k) ?? "").slice(0, 5000);
  const id = `${new Date().toISOString().slice(0, 10)}-${crypto.randomUUID().slice(0, 8)}`;

  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  const total = files.reduce((s, f) => s + f.size, 0);
  if (total > MAX_TOTAL) return new Response("Files over 20 MB", { status: 413 });
  const stored: string[] = [];
  for (const f of files) {
    if (!ALLOWED.test(f.name)) return new Response(`File type not allowed: ${f.name}`, { status: 415 });
    if (env.UPLOADS) {
      const key = `${id}/${f.name.replace(/[^\w.\-]/g, "_")}`;
      await env.UPLOADS.put(key, f.stream(), { httpMetadata: { contentType: f.type } });
      stored.push(key);
    }
  }

  const rows = FIELDS.map((k) => `<tr><th align="left" style="padding:4px 12px 4px 0">${k.replace(/_/g, " ")}</th><td>${esc(data[k] || "—")}</td></tr>`).join("");
  const html = `<h2>New project enquiry ${id}</h2><table>${rows}</table><p>Files: ${stored.length ? stored.map(esc).join(", ") + " (in R2 bucket penumbra-enquiry-uploads)" : "none"}</p>`;
  const mail = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.ENQUIRY_FROM_EMAIL ?? "Penumbra website <website@resend.dev>", to: [env.ENQUIRY_TO_EMAIL], reply_to: data.email, subject: `New enquiry: ${data.name} · ${data.project_type} · ${data.location}`, html }),
  });
  if (!mail.ok) return new Response("Email failed", { status: 502 });

  if (env.SHEETS_WEBHOOK_URL) {
    // Best effort: an email has already gone out, so a Sheets hiccup shouldn't fail the visitor's submission.
    await fetch(env.SHEETS_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, submittedAt: new Date().toISOString(), ...data, files: stored.join(", ") }) }).catch(() => {});
  }
  return new Response("ok");
};
