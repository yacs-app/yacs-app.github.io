# yacs-app.github.io

Landing page and documentation for [YACS](https://github.com/yacs-app/yacs), built with Next.js (static export), MDX and Tailwind CSS, using Bun.

```sh
bun install
bun run dev     # http://localhost:3000
bun run build   # static site in ./out
bun run start   # serve ./out locally
```

- Landing page: `src/app/page.tsx`
- Docs: `src/app/docs/<slug>/page.mdx`. Add a new page there and list it in `docsNav` in `src/lib/site.ts`.

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml` (set **Settings → Pages → Source** to "GitHub Actions").
