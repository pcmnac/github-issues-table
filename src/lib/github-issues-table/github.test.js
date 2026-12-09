import { describe, expect, it, vi } from 'vitest';
import { fetchIssues, isValidName } from './github';

const reply = (body, status = 200, headers = {}) =>
  Promise.resolve(new Response(JSON.stringify(body), { status, headers }));

describe('fetchIssues', () => {
  it('requests the issues without credentials and returns the list', async () => {
    const fetchImpl = vi.fn(() => reply([{ id: 1 }]));
    await expect(
      fetchIssues('facebook', 'react', { fetchImpl }),
    ).resolves.toEqual([{ id: 1 }]);
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe('https://api.github.com/repos/facebook/react/issues');
    expect(init.headers).not.toHaveProperty('Authorization');
  });

  it('rejects missing and malformed names without calling GitHub', async () => {
    const fetchImpl = vi.fn();
    await expect(fetchIssues('', 'react', { fetchImpl })).rejects.toThrow(
      'no user/repo provided',
    );
    await expect(fetchIssues('a/b', '../x?y=1', { fetchImpl })).rejects.toThrow(
      'invalid user/repo',
    );
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(isValidName('my-org')).toBe(true);
    expect(isValidName('bad name')).toBe(false);
  });

  it('explains the rate limit and when it resets', async () => {
    const reset = String(Math.floor(Date.now() / 1000) + 600);
    const fetchImpl = () =>
      reply({ message: 'API rate limit exceeded for 1.2.3.4' }, 403, {
        'x-ratelimit-remaining': '0',
        'x-ratelimit-reset': reset,
      });
    await expect(fetchIssues('a', 'b', { fetchImpl })).rejects.toThrow(
      /rate limit reached.*Try again after/,
    );
  });

  it('shows the GitHub message for other errors and survives non-JSON bodies', async () => {
    await expect(
      fetchIssues('a', 'b', {
        fetchImpl: () => reply({ message: 'Not Found' }, 404),
      }),
    ).rejects.toThrow('Not Found');
    await expect(
      fetchIssues('a', 'b', {
        fetchImpl: () =>
          Promise.resolve(new Response('<html>', { status: 502 })),
      }),
    ).rejects.toThrow('HTTP 502');
  });
});
