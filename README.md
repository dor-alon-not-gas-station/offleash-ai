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
- `src/content/search-terms.json` - searches we want to rank for;
  `.github/workflows/check-rank.yml` checks them daily (needs a `SERPAPI_KEY`
  repository secret from serpapi.com)
- `tools/` - draws Scout and the app screens; `npm run images` redraws them (needs Chrome)
- `astro.config.ts` - production URL, also written in `public/robots.txt`

## Waitlist

Both forms post `email`, `source` and a hidden bot trap, `website`, to
`/api/waitlist`. `npm run dev` saves signups to `data/waitlist.csv` (ignored by
git). **Production has no `/api/waitlist` yet, so signups there show an error.**

## Add a blog post

Copy `src/content/blog/example-post.md`. The new file's name becomes the
address: `my-post.md` is served at `/blog/my-post/`. Fill in the `title`,
`description` and `date` at the top. Set `updated` when you revise a post.

Posts with `draft: true` show up in `npm run dev` but are left out of the
build. Delete that line to publish. Published posts are added to
`/sitemap.xml` automatically. After a deploy, run `npm run indexnow` to tell
Bing about the changes.

## Before launch

- Connect `/api/waitlist` to a real email list
- Replace `hello@offleash.example` with a real address
- Point the Instagram and TikTok icons at real pages
- Fill in the draft privacy policy and terms, then remove their `noindex`
- Check that every feature on the homepage matches the app
- The homepage layout and `public/assets/css/site.css` come from justlog.app:
  get permission or restyle
