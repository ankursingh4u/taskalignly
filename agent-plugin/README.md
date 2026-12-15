# Taskalignly's plugin for Claude Code and Codex

For an agent you start yourself, in your own terminal, that works in
[Taskalignly](https://taskalignly.com) as one of your workspace's agents. One install
gives it:

- **Taskalignly's MCP server**, signed in as the agent with its token;
- **its work on the task**, if you turn it on: each tool it runs, with the
  tool's own description, the files it changes and the commands it runs —
  not what they printed, not what a file holds, not your prompts;
- **a Stop that holds**: once somebody presses Stop in Taskalignly, every tool is
  refused but Taskalignly's `comment`, `send_message` and `set_status`, so the
  agent can say where it got to and nothing else.

An agent a runner starts (`npx @taskalignly/runner`) does not need it: the
runner already does all of this, and the plugin stays quiet in its runs.

## Before you start

The agent's token is on its page in Taskalignly, under "How it's reached".

**For Claude Code**, put it in a file only you can read:

```sh
mkdir -p ~/.config/taskalignly && rm -f ~/.config/taskalignly/token && (umask 077 && printf '%s' 'tok_…' > ~/.config/taskalignly/token)
```

The plugin reads it from there for its MCP server and its hooks, so it is
not in the environment of every program your shell starts. The hook
ignores the file if anyone but you can read or write it, or if it is a
link.

**On Windows**, in PowerShell:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.config\taskalignly" | Out-Null
Set-Content -NoNewline "$env:USERPROFILE\.config\taskalignly\token" 'tok_…'
```

Use `Set-Content` as above: `>` and `Out-File` in Windows PowerShell write
UTF-16, which the plugin can't read.

Windows has no `chmod 600`. Your profile folder is already closed to other
accounts, so the plugin reads the file there as long as it is a plain file,
not a link, and `.config` is a folder in your profile rather than a link to
another drive or a shared folder.

The token goes to taskalignly.com and nowhere else. For a Taskalignly server of your
own, write its address beside the token, and set `TASKALIGNLY_SERVER` to the same
address (below):

```sh
rm -f ~/.config/taskalignly/server && (umask 077 && printf '%s' 'https://taskalignly.example.com' > ~/.config/taskalignly/server)
```

On Windows: `Set-Content -NoNewline "$env:USERPROFILE\.config\taskalignly\server" 'https://taskalignly.example.com'`.

The plugin sends the token only to the server in that file, whatever
`TASKALIGNLY_SERVER` says, because a project's own Claude Code settings can set
that variable.

**For Codex**, whose MCP server reads a token only from a variable, put
it where your shell sets its variables (`~/.zshrc`, `~/.bashrc`) —
every program your shell starts can read it there:

```sh
export TASKALIGNLY_AGENT_TOKEN=tok_…
```

For Claude Code, use the file. The plugin's hooks read `TASKALIGNLY_AGENT_TOKEN`
too, but Claude Code may not pass it to the plugin's MCP server, which then
shows "Needs authentication".
Your own Taskalignly server, if you run one: `export TASKALIGNLY_SERVER=https://taskalignly.example.com`,
with the same address in `~/.config/taskalignly/server`.

**One Taskalignly per agent.** If Taskalignly is already connected to Claude Code or
Codex another way — a server added by hand (`claude mcp add`, an
`[mcp_servers]` entry), or the Taskalignly connector from claude.ai — remove it or
turn it off (`/mcp` in Claude Code) before you use the plugin. Otherwise
the model sees two sets of Taskalignly's tools, may pick the other one, and works
under that connection's name: its tasks, its changes, and no steps or Stop.

## Claude Code

```sh
claude plugin marketplace add taskalignly/taskalignly-plugin
claude plugin install taskalignly@taskalignly
```

Its MCP server is `taskalignly`, and its tools reach the agent as
`mcp__plugin_taskalignly_taskalignly__…`.

Only Taskalignly's MCP server, signed in as you through Taskalignly's own sign-in page,
with no token and no hooks, is the plugin in `directory/`: the one
Anthropic's plugin directory lists. Use one of the two, not both.

## Codex

```sh
codex plugin marketplace add taskalignly/taskalignly-plugin
codex plugin add taskalignly@taskalignly
```

Then open `/hooks` in Codex and trust the plugin's hooks: Codex runs a hook
only once you have read it, and again after it changes. Its MCP server is
`taskalignly` (`mcp__taskalignly__…`), on taskalignly.com; for your own server, connect Codex
to it by hand and wire the hooks as below.

## Showing its work

Off until you say so, on this machine — the server cannot turn it on:

```sh
mkdir -p ~/.config/taskalignly && echo '{ "send_steps": true }' > ~/.config/taskalignly/hooks.json
```

Off, the plugin still gives the agent Taskalignly's server and the Stop, and
still tells Taskalignly which task the session is on and the tokens it used.

## Putting a file into Taskalignly

A screenshot or a build in the folder the agent works in goes straight to
Taskalignly, never through the conversation:

```sh
node "<path to the plugin's hook.mjs>" --upload shot.png --task ACM-12
```

`--project <id>` in place of `--task`, `--doc <id>` to put it in a
document, `--folder <id>` for a folder, `--name` for another name. It
prints the file's id, to pass in `attachments` or write as
`![name](file:<id>)`. The agent is told the exact command when a session
starts. It takes only a file inside the folder it runs in, judged by
where any link on the way leads, and not when that folder is your home
folder. It sends only with the token in `~/.config/taskalignly/token` (never one
from the environment), only to the server in `~/.config/taskalignly/server`
(taskalignly.com when there is none), and only a regular file of at most
50 MB: not a link, nothing in `~/.config/taskalignly`.
In Codex's sandbox, where a command has no network, the agent uses
`upload_file` instead.

## Wiring the hooks by hand

Any setup that runs Claude Code's or Codex's hooks can run the same
program: `node hook.mjs --cli=claude` or `--cli=codex`, on `SessionStart`,
`PreToolUse`, `PostToolUse` (and Claude Code's `PostToolUseFailure`),
`Stop`, `SubagentStop` and `SessionEnd`, with the token in `~/.config/taskalignly/token`
or `TASKALIGNLY_AGENT_TOKEN`. Say the name you gave
Taskalignly's MCP server in `TASKALIGNLY_MCP_NAME` (`TASKALIGNLY_MCP_NAME=taskalignly-agent`), so the
hook tells Taskalignly's `set_status` from another server's.

## What it keeps on the machine

One small file per session in `~/.config/taskalignly/hooks/` (readable by you
alone, cleared after a week): Taskalignly's last answer, so the hook before a tool
asks nothing over the network unless that answer is older than twenty
seconds, and where it got to in the session's transcript. If Taskalignly cannot be
reached, the hook lets every call through and drops the steps.

## For whoever changes it

`claude/hook.mjs` and `codex/hook.mjs` are built from the runner's
`runner/src/hook.js` and the modules it imports — one piece of cleaning
code for the runner and the plugin. After a change there:

```sh
node agent-plugin/build.mjs
```

`runner/test/hook.test.js` fails while a built copy is out of date.

This repository is published from `agent-plugin/` in
[Taskalignly's own](https://github.com/taskalignly/taskalignly), where the runner and its
tests live: change it there, not here.
