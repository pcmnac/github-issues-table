# GitHub Issues Table

A React component that shows the issues of a public GitHub repository in a table (number, title, dates, labels, state), with a
search box that filters by title. Published on npm as `@pcmnac/github-issues-table`.

![GitHub Issues Table](assets/github-issues-table.png)

## Usage

### Setup

```sh
npm i @pcmnac/github-issues-table semantic-ui-css semantic-ui-react
```

`react`, `react-dom`, `semantic-ui-css` and `semantic-ui-react` are peer dependencies (React >= 16.8 because the component uses
hooks). Import the Semantic UI stylesheet once in your app:

```jsx
import 'semantic-ui-css/semantic.min.css';
```

### Example

```jsx
import React from 'react';
import GithubIssuesTable from '@pcmnac/github-issues-table';

const App = () => (
  <div>
    <h1>My App</h1>
    <GithubIssuesTable user="facebook" repo="react" />
  </div>
);

export default App;
```

### Props

| Prop    | Description                                                                         |
| ------- | ----------------------------------------------------------------------------------- |
| `user`  | GitHub user or organization                                                         |
| `repo`  | repository name                                                                     |
| `delay` | optional, milliseconds to wait before requesting (default `200`, debounces changes) |

### Behavior to know

- It calls `https://api.github.com/repos/<user>/<repo>/issues` from the browser, **unauthenticated**: no token is used or
  accepted, so nothing secret can end up in your bundle. GitHub limits unauthenticated requests per IP address (60 per hour);
  when the limit is reached the component shows a message with the reset time.
- Only the first page of results GitHub returns (30 items by default) is listed, and GitHub includes pull requests in that list.
- `user` and `repo` are validated (letters, digits, `.`, `_`, `-`) before the URL is built.
- Errors are shown in an alert region, the table has an accessible name and a labelled search field.

## Development

Requirements: Node.js >= 22 and npm.

```sh
git clone https://github.com/pcmnac/github-issues-table.git
cd github-issues-table
npm ci
npm start        # Vite demo page (src/App.jsx) that loads issues of any repo
```

| Script                                    | What                                                                 |
| ----------------------------------------- | -------------------------------------------------------------------- |
| `npm run lint`                            | ESLint 9 (flat config, react-hooks, jsx-a11y)                        |
| `npm run format` / `npm run format:check` | Prettier                                                             |
| `npm test`                                | Vitest + Testing Library (GitHub client and component, mocked fetch) |
| `npm run build`                           | Babel compiles `src/lib` to `dist/` (CSS copied, imports preserved)  |
| `npm run check`                           | lint + format check + tests + build (CI and `prepublishOnly`)        |

Layout: `src/lib/` is the published component (`github.js` talks to GitHub, `index.jsx` holds the state with hooks,
`presenter.jsx` renders with Semantic UI React); `src/App.jsx` is only the demo.

### Build and publish

```sh
npm version x.y.z
npm publish      # prepublishOnly runs lint, tests and the build first
```

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; nothing here needs one.
- **Exact versions, no ranges** for dependencies and devDependencies (`save-exact=true`); peer dependencies stay ranges. The lockfile is committed and CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` (days) in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}` (development); `packageManager` pins the npm version.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`).

## Documentation

[AGENTS.md](./AGENTS.md) (guide for coding agents), [docs/adr](./docs/adr/README.md) (decision records) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
