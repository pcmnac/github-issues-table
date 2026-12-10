# 0002. Develop and test on React 18.3.1 because of Semantic UI React

- Status: Accepted
- Date: 2026-12-09

## Context

The component renders with `semantic-ui-react`. Its latest stable release, 2.1.5, declares peers up to React 18 and uses APIs removed in React 19. Version 3.0 is a beta from 2023.

## Decision

`react` and `react-dom` are pinned at 18.3.1 in `devDependencies` for the demo and tests, and `semantic-ui-react` at 2.1.5 and `semantic-ui-css` at 2.5.0. The published peer ranges stay open (`react` and `react-dom` `>=16.8.0`).

## Consequences

- Moving development to React 19 means replacing Semantic UI React, not just bumping versions.
- Dependabot majors for these packages should not be merged without that decision.
