import React from 'react';
import { Dimmer, Form, Label, Loader, Message, Table } from 'semantic-ui-react';
import './github-issues-table.css';

const isHexColor = (value) => /^[0-9a-f]{6}$/i.test(value ?? '');

// Custom label to show in IssuesTable
const IssueLabel = ({ user, repo, color, name }) => (
  <span
    className="custom-label"
    style={isHexColor(color) ? { backgroundColor: `#${color}` } : undefined}
  >
    <Label>
      <a
        href={`https://github.com/${encodeURIComponent(user)}/${encodeURIComponent(repo)}/labels/${encodeURIComponent(name)}`}
      >
        {name}
      </a>
    </Label>
  </span>
);

const DateCell = ({ value }) => (
  <Table.Cell>
    <time dateTime={value}>{new Date(value).toLocaleString()}</time>
  </Table.Cell>
);

// Simple presentational component to show a single row in IssuesTable
const IssueRow = ({
  user,
  repo,
  number,
  html_url,
  title,
  created_at,
  updated_at,
  labels = [],
  state,
}) => (
  <Table.Row>
    <Table.Cell textAlign="center">
      <a href={html_url}>#{number}</a>
    </Table.Cell>
    <Table.Cell>{title}</Table.Cell>
    <DateCell value={created_at} />
    <DateCell value={updated_at} />
    <Table.Cell>
      {labels.map((label) => (
        <IssueLabel key={label.id} user={user} repo={repo} {...label} />
      ))}
    </Table.Cell>
    <Table.Cell>
      <Label color={state === 'open' ? 'red' : 'teal'} tag>
        {state}
      </Label>
    </Table.Cell>
  </Table.Row>
);

// IssuesTable presenter component
const GithubIssuesTablePresenter = ({
  user,
  repo,
  data = [],
  loading,
  error,
  errorMessage,
  filter,
  onFilterChange,
}) => {
  if (loading) {
    return (
      <Dimmer active inverted role="status">
        <Loader>Loading</Loader>
      </Dimmer>
    );
  }

  if (error) {
    return (
      <Message negative role="alert">
        <Message.Header>Error :(</Message.Header>
        <p>{errorMessage}</p>
      </Message>
    );
  }

  if (data.length === 0) {
    return (
      <Message warning>
        <Message.Header>There are no issues on this project</Message.Header>
      </Message>
    );
  }

  const needle = filter.toLowerCase();
  const issues = filter
    ? data.filter((issue) => issue.title.toLowerCase().includes(needle))
    : data;

  return (
    <div>
      <Form.Field inline>
        <Form.Input
          fluid
          icon="search"
          placeholder="search for issue text"
          aria-label="Search issues by title"
          onChange={onFilterChange}
          value={filter}
        />
      </Form.Field>
      <Table
        className="result-table"
        celled
        striped
        aria-label={`Issues of ${user}/${repo}`}
      >
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell width={1} textAlign="center">
              Issue Number
            </Table.HeaderCell>
            <Table.HeaderCell>Title</Table.HeaderCell>
            <Table.HeaderCell width={1}>Created At</Table.HeaderCell>
            <Table.HeaderCell width={1}>Updated At</Table.HeaderCell>
            <Table.HeaderCell>Labels</Table.HeaderCell>
            <Table.HeaderCell textAlign="center">State</Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {issues.map((issue) => (
            <IssueRow key={issue.id} {...issue} user={user} repo={repo} />
          ))}
        </Table.Body>
      </Table>
    </div>
  );
};

export default GithubIssuesTablePresenter;
