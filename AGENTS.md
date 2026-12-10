# AGENTS.md

React component (`@pcmnac/github-issues-table`, published on npm) that lists the issues of a public GitHub repository in a Semantic UI table with a title filter. Details in [README.md](./README.md).

## Layout

- `src/lib/github-issues-table/` the published component: `github.js` (GitHub API client), `index.jsx` (state, hooks), `presenter.jsx` (Semantic UI React rendering), CSS and tests.
- `src/App.jsx`, `src/main.jsx`, `index.html` demo page served by Vite; not published.
- `dist/` Babel output of `src/lib`; git-ignored, never commit it.
- `.github/workflows/` CI (`ci.yml`) and CodeQL (`codeql.yml`); `.github/dependabot.yml`.
- `docs/adr/` decision records.

## Commands

- `npm ci` install.
- `npm run check` lint, format check, tests and build; this is what CI runs and what `prepublishOnly` runs. Run it before every PR.
- `npm run lint`, `npm run format` (writes), `npm test` (Vitest, mocked fetch), `npm run build` (Babel to `dist/`).
- `npm start` Vite demo page; stop it yourself when done.

## Conventions

- Every `dependencies`/`devDependencies` entry is an exact version (no `^`, `~`, `*`). `peerDependencies` stay ranges. `.npmrc` has `save-exact`, `ignore-scripts=true`, `engine-strict`, `audit-level=high`, `min-release-age=3`.
- npm is the package manager (`packageManager` pins it).
- ESM package (`"type": "module"`); the published `dist` is ESM. Classic JSX runtime so older React keeps working.
- The component calls the GitHub API unauthenticated from the browser; no token anywhere.
- GitHub Actions are pinned by full commit SHA with a `# vX.Y.Z` comment.
- Dependabot PRs use the `⬆️` commit prefix.

## Do not

- Do not loosen pins, add `^`/`~` to non-peer dependencies, or switch to pnpm or yarn.
- Do not enable dependency lifecycle scripts.
- Do not run `npm publish`, `npm version` or tag releases without the owner asking.
- Do not move to React 19 without replacing Semantic UI React (see ADR 0002).
- Do not add tokens, secrets or deploy jobs.
