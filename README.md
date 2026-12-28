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

- `src/site.ts` - all homepage copy, page title and description, optional button
- `src/pages/` - one file per URL
- `src/layouts/Base.astro` - document head and meta tags
- `src/styles/global.css` - colors, fonts, shared styles

## Before launch

- Replace the placeholder copy in `src/site.ts` and add a `cta`
- Set `site` in `astro.config.ts` to the production URL
