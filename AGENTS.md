# AGENTS.md

## Cursor Cloud specific instructions

### Current repository state (important)

At the time this file was written, this repository contains **no application code**. The
only tracked files are `.github/workflows/nextjs.yml` (GitHub's stock "Deploy Next.js
site to Pages" workflow) and this `AGENTS.md`. There is no `package.json`, lockfile, or
source directory yet.

Because of this, there is currently **nothing to install, build, run, or test**. Once the
Next.js application is committed (a `package.json` plus source), the notes below apply.

### Intended stack

- Framework: **Next.js** (static export to `./out`, deployed to GitHub Pages via
  `.github/workflows/nextjs.yml`).
- Runtime: Node.js. The CI workflow targets Node **20**; the Cloud VM ships a compatible
  Node (v22.x), which Next.js supports. No `.nvmrc`/`engines` pin exists yet, so the
  system Node is used.
- Package manager: auto-detected by CI — `yarn` if `yarn.lock` exists, otherwise `npm ci`.
  Match whichever lockfile the app commits.

### Toolchain available on the VM

`node`, `npm`, `yarn`, and `pnpm` are all preinstalled. Verify with `node -v` / `npm -v`.

### Running once code exists

Standard Next.js commands (see the app's `package.json` scripts once added):

- Install: `npm ci` (or `yarn install` / `pnpm install` per the committed lockfile).
- Dev server: `npm run dev` (Next.js dev server on port 3000).
- Build (matches CI): `next build` (produces static `./out` for GitHub Pages).
- Lint: `next lint` / `npm run lint`.

### Environment readiness note

The Cloud environment was verified capable of running the intended stack: a throwaway
`create-next-app` project (created outside this repo) installed cleanly and its dev server
served HTTP 200 on `http://localhost:3000`. That scaffold was not committed.
