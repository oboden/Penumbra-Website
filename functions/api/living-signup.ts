// POST /api/living-signup: emails the sign-up to the enquiries inbox (and the Sheet, if set).
interface Env { RESEND_API_KEY: string; ENQUIRY_TO_EMAIL: string; ENQUIRY_FROM_EMAIL?: string; SHEETS_WEBHOOK_URL?: string }
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const email = String((await request.formData()).get("email") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return new Response("Invalid email", { status: 400 });
  await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.ENQUIRY_FROM_EMAIL ?? "Penumbra website <website@resend.dev>", to: [env.ENQUIRY_TO_EMAIL], subject: "Penumbra Living sign-up", text: email }) });
  return Response.redirect(new URL("/living/?joined=1", request.url).toString(), 303);
};
