import React, { useState } from 'react';
import { Button, Form } from 'semantic-ui-react';
import GithubIssuesTable from './lib';

/** Demo page: pick a user and repository and load their issues with the component. */
export default function App() {
  const [text, setText] = useState({ user: 'facebook', repo: 'react' });
  const [target, setTarget] = useState(text);

  const handleChange = (event) =>
    setText({ ...text, [event.target.name]: event.target.value });

  return (
    <main>
      <Form
        onSubmit={() =>
          setTarget({ user: text.user.trim(), repo: text.repo.trim() })
        }
      >
        <Form.Group widths="equal" inline>
          <Form.Input
            name="user"
            fluid
            label="User"
            placeholder="GitHub user"
            onChange={handleChange}
            value={text.user}
          />
          <Form.Input
            name="repo"
            fluid
            label="Repo"
            placeholder="Repository name"
            onChange={handleChange}
            value={text.repo}
          />
        </Form.Group>
        <Button type="submit">Load Issues</Button>
      </Form>

      {target.user && target.repo && (
        <h1>
          Issues of{' '}
          <a href={`https://github.com/${target.user}/${target.repo}`}>
            {target.user}/{target.repo}
          </a>
        </h1>
      )}
      <GithubIssuesTable user={target.user} repo={target.repo} />
    </main>
  );
}
