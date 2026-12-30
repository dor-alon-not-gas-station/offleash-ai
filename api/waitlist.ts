/**
 * Production waitlist endpoint (a Vercel function). Saves each signup in
 * PostHog as a person with an email and a `waitlist_joined` event. It runs on
 * the server so ad blockers can't lose signups.
 * `dev/waitlist.ts` stands in for it in `npm run dev`.
 */
const emailPattern = /^[a-z0-9][a-z0-9._%+'-]*@[a-z0-9-]+(\.[a-z0-9-]+)+$/;

const reply = (status: number, message: string) =>
  new Response(message, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });

export async function POST(request: Request) {
  const body = await request.text();
  if (body.length > 2000) return reply(413, "That was too long.");
  const form = new URLSearchParams(body);
  const email = (form.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !emailPattern.test(email))
    return reply(400, "That email doesn’t look right.");
  const done = "You’re on the list. We’ll email you when OffLeash AI is ready.";
  // Bots fill the hidden field; accept quietly and drop.
  if (form.get("website")) return reply(200, done);
  const source = (form.get("source") ?? "").replace(/[^a-z-]/g, "").slice(0, 30);

  try {
    const token = process.env.PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
    if (!token) throw new Error("PUBLIC_POSTHOG_PROJECT_TOKEN is not set");
    const host =
      process.env.PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com";
    const response = await fetch(new URL("/i/v0/e/", host), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: token,
        event: "waitlist_joined",
        distinct_id: email,
        properties: {
          source,
          $set: { email },
          $set_once: { waitlist_source: source },
          // Otherwise everyone would appear to be at Vercel's data center.
          $geoip_disable: true,
        },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`PostHog: HTTP ${response.status}`);
  } catch (error) {
    console.error("Waitlist signup not saved:", error);
    return reply(502, "That didn’t go through. Please try again in a minute.");
  }
  return reply(200, done);
}
