const NAME_PATTERN = /^[A-Za-z0-9_.-]{1,100}$/;

/** True when `user` and `repo` look like a GitHub owner and repository name (guards the URL we build). */
export const isValidName = (value) => NAME_PATTERN.test(value ?? '');

function rateLimitMessage(response) {
  const reset = Number(response.headers.get('x-ratelimit-reset'));
  const when = reset
    ? ` Try again after ${new Date(reset * 1000).toLocaleTimeString()}.`
    : ' Try again later.';
  return `GitHub API rate limit reached (unauthenticated requests are limited).${when}`;
}

/**
 * Lists the issues of a public repository with an unauthenticated request (no token is ever sent).
 * Rejects with an Error whose message is meant to be shown to the user.
 */
export async function fetchIssues(
  user,
  repo,
  { signal, fetchImpl = (...args) => fetch(...args) } = {},
) {
  if (!user || !repo) throw new Error('no user/repo provided');
  if (!isValidName(user) || !isValidName(repo))
    throw new Error('invalid user/repo');

  const url = `https://api.github.com/repos/${encodeURIComponent(user)}/${encodeURIComponent(repo)}/issues`;
  const response = await fetchImpl(url, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  });

  // The GitHub API answers with JSON even on errors, but be defensive about proxies and outages.
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const limited =
      response.status === 429 ||
      (response.status === 403 &&
        response.headers.get('x-ratelimit-remaining') === '0');
    if (limited) throw new Error(rateLimitMessage(response));
    throw new Error(body?.message ?? `GitHub answered HTTP ${response.status}`);
  }
  if (!Array.isArray(body))
    throw new Error('GitHub returned an unexpected response');
  return body;
}
