import React, { useEffect, useState } from 'react';
import { fetchIssues } from './github';
import Presenter from './presenter';

/**
 * Table with the issues of a public GitHub repository.
 * Props: `user`, `repo` and an optional `delay` (ms, default 200) that debounces the request.
 */
function GithubIssuesTable({ user, repo, delay = 200 }) {
  // Result of the last finished request, tagged with the target it belongs to: while it does not match
  // the current user/repo, the table is loading (derived, so no state is set synchronously in the effect).
  const [result, setResult] = useState({
    target: null,
    data: [],
    errorMessage: null,
  });
  const [filter, setFilter] = useState('');

  const missing = !user || !repo;
  const target = `${user}/${repo}`;

  useEffect(() => {
    if (missing) return undefined;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const data = await fetchIssues(user, repo, {
          signal: controller.signal,
        });
        setResult({ target, data, errorMessage: null });
      } catch (error) {
        if (error.name === 'AbortError') return;
        setResult({ target, data: [], errorMessage: error.message });
      }
    }, delay);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [missing, user, repo, target, delay]);

  const errorMessage = missing
    ? 'no user/repo provided'
    : result.target === target
      ? result.errorMessage
      : null;

  return (
    <Presenter
      data={result.target === target ? result.data : []}
      loading={!missing && result.target !== target}
      error={errorMessage !== null}
      errorMessage={errorMessage}
      user={user}
      repo={repo}
      filter={filter}
      onFilterChange={(event) => setFilter(event.target.value)}
    />
  );
}

export default GithubIssuesTable;
