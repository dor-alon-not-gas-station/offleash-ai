import { getCollection } from "astro:content";

/** Blog posts, newest first. Drafts are only included in `npm run dev`. */
export async function getPosts() {
  const posts = await getCollection(
    "blog",
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
