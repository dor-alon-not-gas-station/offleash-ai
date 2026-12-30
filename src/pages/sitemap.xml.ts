import type { APIRoute } from "astro";
import { getPosts } from "../blog";

/** Lists the homepage, the blog page and every published post. */
export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const pages: { path: string; date?: Date }[] = [
    { path: "/" },
    { path: "/blog/" },
    ...posts.map(({ id, data }) => ({ path: `/blog/${id}/`, date: data.updated ?? data.date })),
  ];
  const urls = pages.map(({ path, date }) => {
    const lastmod = date
      ? `<lastmod>${date.toISOString().slice(0, 10)}</lastmod>`
      : "";
    return `<url><loc>${new URL(path, site).href}</loc>${lastmod}</url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
