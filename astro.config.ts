import { defineConfig } from "astro/config";
import { devWaitlist } from "./dev/waitlist";

// `site` is used for canonical and og:url tags, structured data and the sitemap.
export default defineConfig({
  site: "https://www.tryoffleash.app",
  integrations: [devWaitlist()],
});
