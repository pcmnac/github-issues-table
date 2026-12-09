import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import GithubIssuesTable from '.';

const issues = [
  {
    id: 1,
    number: 10,
    title: 'Crash on startup',
    html_url: 'https://github.com/o/r/issues/10',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-02T00:00:00Z',
    state: 'open',
    labels: [{ id: 5, name: 'bug', color: 'd73a4a' }],
  },
  {
    id: 2,
    number: 11,
    title: 'Add dark mode',
    html_url: 'https://github.com/o/r/issues/11',
    created_at: '2026-01-03T00:00:00Z',
    updated_at: '2026-01-04T00:00:00Z',
    state: 'closed',
    labels: [],
  },
];

const respond = (body, status = 200) =>
  vi.fn(async () => new Response(JSON.stringify(body), { status }));

afterEach(() => vi.unstubAllGlobals());

describe('GithubIssuesTable', () => {
  it('renders an accessible table with the issues and filters them by title', async () => {
    vi.stubGlobal('fetch', respond(issues));
    const user = userEvent.setup();
    render(<GithubIssuesTable user="o" repo="r" delay={0} />);

    const table = await screen.findByRole('table', { name: 'Issues of o/r' });
    expect(within(table).getAllByRole('columnheader')).toHaveLength(6);
    expect(within(table).getByRole('link', { name: '#10' })).toHaveAttribute(
      'href',
      'https://github.com/o/r/issues/10',
    );
    expect(within(table).getByRole('link', { name: 'bug' })).toHaveAttribute(
      'href',
      'https://github.com/o/r/labels/bug',
    );

    await user.type(screen.getByLabelText('Search issues by title'), 'dark');
    expect(screen.queryByText('Crash on startup')).not.toBeInTheDocument();
    expect(screen.getByText('Add dark mode')).toBeInTheDocument();
  });

  it('announces errors from the GitHub API', async () => {
    vi.stubGlobal('fetch', respond({ message: 'Not Found' }, 404));
    render(<GithubIssuesTable user="o" repo="missing" delay={0} />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Not Found');
  });

  it('asks for user and repo when they are missing', async () => {
    const fetchMock = respond([]);
    vi.stubGlobal('fetch', fetchMock);
    render(<GithubIssuesTable user="o" />);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'no user/repo provided',
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('says so when the repository has no issues', async () => {
    vi.stubGlobal('fetch', respond([]));
    render(<GithubIssuesTable user="o" repo="r" delay={0} />);
    expect(
      await screen.findByText('There are no issues on this project'),
    ).toBeInTheDocument();
  });
});
