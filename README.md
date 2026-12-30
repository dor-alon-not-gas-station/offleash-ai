# OffLeash AI website

Marketing site for OffLeash AI. Built with [Astro](https://astro.build) and
TypeScript; it builds to static HTML with one small script for scroll effects
and the waitlist form.

```bash
fnm use         # Node 24, from .node-version (any Node >= 22.23.4 works)
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check, then build to dist/
npm run preview  # serve the build
```

## Where things are

- `src/pages/` - one file per URL; homepage copy is in `index.astro`
- `src/content/blog/` - blog posts, one Markdown file each
- `src/components/` - header and footer shared by every page
- `src/layouts/Base.astro` - document head, header and footer
- `src/site.ts` - site name, titles and descriptions
- `src/styles/pages.css` - blog, legal and 404 styles
- `public/assets/` - homepage styles, fonts and `site.js`
- `src/components/PromptBuilder.astro`, `public/assets/prompt-builder.js` - the
  free prompt builder on the homepage
- `src/components/HomeGuides.astro` - the posts linked from the homepage
- `src/content/search-terms.json` - searches we want to rank for;
  `.github/workflows/check-rank.yml` checks them daily (needs a `SERPAPI_KEY`
  repository secret from serpapi.com)
- `tools/` - draws Scout and the app screens; `npm run images` redraws them (needs Chrome)
- `astro.config.ts` - production URL, also written in `public/robots.txt`

## Waitlist

Every form (`src/components/WaitlistForm.astro`) posts `email`, `source` and a
hidden bot trap, `website`, to `/api/waitlist`.

- **Production:** `api/waitlist.ts`, a Vercel function, saves the signup in
  PostHog as a `waitlist_joined` event on a person with that email. It needs
  `PUBLIC_POSTHOG_PROJECT_TOKEN` in Vercel.
- **`npm run dev`:** saves to `data/waitlist.csv` (ignored by git).

## Add a blog post

Copy `src/content/blog/example-post.md`. The new file's name becomes the
address: `my-post.md` is served at `/blog/my-post/`. Fill in the `title`,
`description` and `date` at the top. Set `updated` when you revise a post.

Posts with `draft: true` show up in `npm run dev` but are left out of the
build. Delete that line to publish. Published posts are added to
`/sitemap.xml` automatically. After a deploy, run `npm run indexnow` to tell
Bing about the changes.

## Before launch

- Have a lawyer review the privacy policy, add a way to request deletion, and
  cover the app
- Fill in the draft terms, then remove `noindex` from both pages
- Check that every feature on the homepage matches the app
- The homepage layout and `public/assets/css/site.css` come from justlog.app:
  get permission or restyle
