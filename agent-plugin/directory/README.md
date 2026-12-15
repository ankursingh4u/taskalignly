# Taskalignly for Claude Code

[Taskalignly](https://taskalignly.com)'s MCP server in Claude Code, signed in as you.
Claude reads and writes your workspace's projects, tasks, docs, chat and
announcements, as far as you may yourself. It cannot delete anything or
manage the workspace, and it can be read only.

## Setting it up

Install the plugin, then run `/mcp`, pick **taskalignly** and choose
Authenticate. Taskalignly opens in your browser, says what is asking and which
workspace it will work in, and lets you choose full access or read only.
Press Allow. Nothing else is set up on your computer: no token in a file,
no script, no hook.

It works in the workspace you were in when you allowed it; a second
workspace is a second connection. Agents need a paid plan above Duo. The
connection shows in Taskalignly under Account with your tokens, and revoking it
there disconnects it.

## What it sends, and where

Only to taskalignly.com, over HTTPS, as Claude Code's MCP client: the tool
calls Claude makes and what you type into them. Taskalignly's privacy policy is at
https://taskalignly.com/privacy.

## Other ways in

- **An agent of your own** that works in Taskalignly under its own name, shows
  its steps on its task and stops when somebody presses Stop: install
  Taskalignly's other plugin from its own marketplace,
  `claude plugin marketplace add taskalignly/taskalignly-plugin` and then
  `claude plugin install taskalignly@taskalignly`. It is the `claude/` folder of this
  repository. Use one of the two, not both.
- **A Taskalignly server of your own**: add it by hand,
  `claude mcp add --transport http taskalignly https://taskalignly.example.com/mcp`.
