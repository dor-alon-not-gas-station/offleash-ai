# OffLeash AI website

Marketing site for OffLeash AI. Built with [Astro](https://astro.build) and
TypeScript; it builds to static HTML and ships no JavaScript.

```bash
fnm use         # Node 24, from .node-version (any Node >= 22.23.4 works)
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check, then build to dist/
npm run preview  # serve the build
```

## Where things are

- `src/site.ts` - homepage and blog page copy, titles and descriptions, optional button
- `src/content/blog/` - blog posts, one Markdown file each
- `src/pages/` - one file per URL
- `src/layouts/Base.astro` - document head and meta tags
- `astro.config.ts` - production URL, also written in `public/robots.txt`
- `src/styles/global.css` - colors, fonts, shared styles

## Add a blog post

Copy `src/content/blog/example-post.md`. The new file's name becomes the
address: `my-post.md` is served at `/blog/my-post/`. Fill in the `title`,
`description` and `date` at the top.

Posts with `draft: true` show up in `npm run dev` but are left out of the
build. Delete that line to publish. Published posts are added to
`/sitemap.xml` automatically.

## Before launch

- Replace the placeholder copy in `src/site.ts` and add a `cta`
