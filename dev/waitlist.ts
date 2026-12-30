import { appendFile, mkdir, readFile } from "node:fs/promises";
import type { IncomingMessage } from "node:http";
import type { AstroIntegration } from "astro";

const file = "data/waitlist.csv";
const emailPattern = /^[a-z0-9][a-z0-9._%+'-]*@[a-z0-9-]+(\.[a-z0-9-]+)+$/;
let queue = Promise.resolve();

async function save(email: string, source: string) {
  await mkdir("data", { recursive: true });
  const rows = await readFile(file, "utf8").catch((error) => {
    if (error.code === "ENOENT") return "";
    throw error;
  });
  if (rows.split("\n").some((row) => row.split(",")[0] === email)) return;
  const header = rows ? "" : "email,source,joined_at\n";
  await appendFile(
    file,
    `${header}${email},${source},${new Date().toISOString()}\n`,
  );
}

/** Handles one signup and returns the HTTP status. */
async function join(req: IncomingMessage) {
  if (req.method !== "POST") return 405;
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 2000) return 413;
  }
  const form = new URLSearchParams(body);
  const email = (form.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !emailPattern.test(email)) return 400;
  // Bots fill the hidden field; accept quietly and drop.
  if (form.get("website")) return 200;
  const source = (form.get("source") ?? "").replace(/[^a-z-]/g, "").slice(0, 30);
  const saved = queue.then(() => save(email, source));
  queue = saved.catch(() => {});
  await saved;
  return 200;
}

/** Saves waitlist signups to data/waitlist.csv in `npm run dev` only. */
export const devWaitlist = (): AstroIntegration => ({
  name: "dev-waitlist",
  hooks: {
    "astro:server:setup": ({ server }) => {
      server.middlewares.use("/api/waitlist", async (req, res) => {
        res.statusCode = await join(req).catch((error) => {
          console.error(error);
          return 500;
        });
        res.end();
      });
    },
  },
});
