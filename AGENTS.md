# AGENTS.md

## Cursor Cloud specific instructions

### Product

`nft-group-corporate-site` — a **Next.js** (App Router, TypeScript, Tailwind CSS v4)
corporate marketing site. It is configured for **static export** (`output: "export"` in
`next.config.ts`) and deployed to GitHub Pages via `.github/workflows/nextjs.yml`
(the workflow uploads the `./out` directory).

Routes live under `app/`: `/` (home), `/hizmetler`, `/iletisim`.

### Toolchain

`node`, `npm`, `yarn`, and `pnpm` are preinstalled on the VM. The project uses **npm**
(`package-lock.json`). CI targets Node 20; the VM's Node 22.x is compatible.

### Commands (see `package.json` scripts)

- Install: `npm ci`
- Dev server: `npm run dev` (Next.js on port 3000)
- Lint: `npm run lint` (ESLint / `eslint-config-next`)
- Build: `npm run build` — because `output: "export"` is set, this also writes the static
  site to `./out` (the artifact the Pages workflow deploys).

### Gotchas (non-obvious)

- **`next dev` rewrites this file.** Next.js 16 regenerates the
  `<!-- BEGIN:nextjs-agent-rules -->` block below on every `next dev` run
  (`node_modules/next/dist/server/lib/generate-agent-files.js`). If it shows as an
  uncommitted change, just commit it — deleting it only makes `next dev` recreate it.
  It can be disabled with `agentRules: false` in `next.config.ts`.
- **Static export constraints:** with `output: "export"` there is no Node server at
  runtime, so server-only features (Server Actions, dynamic route handlers, on-demand SSR)
  are not available in the deployed output. Keep pages statically renderable.
- Internal navigation must use `next/link` (`<Link>`), not raw `<a>` — otherwise
  `npm run lint` fails on `@next/next/no-html-link-for-pages`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
