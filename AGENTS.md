# AGENTS.md

## Cursor Cloud specific instructions

### Project Overview

Single Next.js 16 application with dual-app architecture:
- **Portfolio frontend** at `/` — SSR pages fetching content from Sanity CMS
- **Sanity Studio** at `/studio` — client-side CMS admin panel

### Running the Dev Server

```bash
npm run dev
```

Starts Next.js with Turbopack on port 3000. Both the portfolio and Studio are served from the same process.

### Key Commands

| Task | Command |
|------|---------|
| Dev server | `npm run dev` |
| Lint (Biome) | `npm run lint` |
| Format | `npm run format` |
| Build | `npm run build` |
| Type generation | `npm run typegen` |

### Important Notes

- **Middleware file**: In Next.js 16, the middleware is at `proxy.ts` (not `middleware.ts`). It runs Clerk authentication on all routes.
- **`next.config.mjs`**: Uses ESM `export default` syntax (not `module.exports`).
- **External services**: The app depends on Sanity CMS (content), Clerk (auth), and OpenAI ChatKit (AI chat). All are cloud-hosted SaaS — no local databases or services needed.
- **Environment variables**: Must be in `.env.local` (takes priority over `.env`). The committed `.env` file has duplicate placeholder values at the bottom that override real values — always use `.env.local` for local development.
- **Build TypeScript error**: `SkillsChart.tsx` has a type mismatch with `recharts` `LabelFormatter` type. This does not affect the dev server (only the production build).
- **No lockfile**: The repo has no `package-lock.json` or similar lockfile committed. Use `npm install --legacy-peer-deps` (as the Dockerfile does).
- **Node.js version**: Requires Node.js 18+. The Dockerfile uses Node 20.
