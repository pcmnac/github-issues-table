# 0001. Replace Create React App with Vite (demo, tests) and Babel (library build)

- Status: Accepted
- Date: 2026-12-09

## Context

The package was built with Create React App 1, Babel 6 and class components. It is published on npm as `@pcmnac/github-issues-table` (0.1.8), so the library plumbing (`main`, `module`, `files`) had to stay.

## Decision

- Vite serves the demo page (`npm start`, `src/App.jsx`) and Vitest runs the tests with Testing Library in jsdom.
- Babel compiles `src/lib` to `dist/` (`npm run build`): CSS is copied, imports are preserved, and the JSX runtime is `classic` so older React versions still work.
- The component was rewritten with hooks (`useEffect` with debounce and `AbortController`). GitHub calls moved to `github.js`: `user` and `repo` are validated and URL-encoded, requests are unauthenticated, and a rate-limit response shows the reset time.
- `sideEffects: ["*.css"]` and `prepublishOnly: npm run check` guard the package.

## Consequences

- The React peer range rose from `>=16.4.2` to `>=16.8.0` (hooks).
- `dist` is now ESM (the package has `"type": "module"`); it used to be CommonJS. Bundlers are fine, plain `require()` consumers are not.
- No `exports` field was added.
- The next version number and the publish are the owner's call; nothing was published during the migration.
