# Claude Code — Global Config

My personal `~/.claude` setup, kept in git so a new machine gets the same way of
working. Only config files are tracked. Sessions, logs, caches, plugin files and
anything with a login or token are git-ignored (see `.gitignore`).

`CLAUDE.md` is the source of truth for which tools exist and when to use them.
This README only says how to restore the setup.

## What's tracked

- `CLAUDE.md` — toolbox list, how to write to me, how I work, project CLAUDE.md rules.
- `settings.json` — model, output style, permissions, hooks, enabled plugins.
- `skills/` — my own skills (table below).
- `hooks/`, `agents/` — global hooks and agents (below).
- `output-styles/` — the Plain language style.
- `personal-style/` — older convention notes (tracker, docs, testing).

Never tracked: `~/.claude.json` (holds MCP server tokens), `.credentials.json`,
`plugins/`, `remote-settings.json`, `skills/.trash/`.

## Restore on a new machine (Windows)

1. Install Claude Code and log in once (`claude`, then `/login`). This creates `~/.claude`.
2. Pull this repo into it (Git Bash):
   ```bash
   cd ~/.claude
   git init
   git remote add origin https://github.com/aryabhatta22/claude-code-global-configs.git
   git fetch origin
   git checkout -f -B main origin/main
   ```
3. Start a new session and install the plugins:
   ```
   /plugin marketplace add obra/superpowers-marketplace
   /plugin marketplace add DietrichGebert/ponytail
   /plugin install superpowers@superpowers-marketplace
   /plugin install ponytail@ponytail
   /plugin install context7@claude-plugins-official
   /plugin install security-guidance@claude-plugins-official
   /plugin install claude-code-setup@claude-plugins-official
   /plugin install claude-md-management@claude-plugins-official
   /plugin install frontend-design@claude-plugins-official
   ```
   Linear (`linear@claude-plugins-official`) only where the work is tracked in Linear.
4. Install the Claude in Chrome extension in that machine's Chrome.
5. Add MCP servers again with `claude mcp add` (for example GitHub), using a
   **new token made for that machine**. Never copy `~/.claude.json`.
6. Restart Claude Code. Check `/plugin` and the skill list.

## Model

Default is **Sonnet 5.5** (`"model": "sonnet"` in `settings.json`). Switch to Opus
with `/model` for a session when the work needs it.

## Plugins

| Plugin | Purpose |
|---|---|
| superpowers | Brainstorm → spec → TDD for big tasks. On by default. |
| ponytail | Keeps designs and code small. Used at set moments only (see `CLAUDE.md`). |
| context7 | Current library docs instead of guessing. |
| security-guidance | Passive security review. |
| claude-code-setup | Run once per new repo. |
| claude-md-management | Audit and update CLAUDE.md files. |
| frontend-design | Visual direction for new UI. |
| linear | Linear tickets (only where used). |

## Skills (`skills/`)

| Skill | Invoke | Purpose |
|---|---|---|
| project-setup | `/project-setup` (manual) | Scaffold a new repo. Holds `claude-md-template.md` for every project's CLAUDE.md. |
| update-tracker | `/update-tracker` (manual) | Update an in-repo TRACKER/PLAN file. Not for Linear/Jira repos. |
| create-mental-map | automatic | Structure a topic or system into the right shape. |

## Hooks (`hooks/`, switched on in `settings.json`)

- **PreCompact** — reminds to save progress (tracker or ticket) before the chat is compacted.
- **PostToolUse** (`Edit`/`Write`) — `ruff format` on edited `.py` files, and
  `run-related-tests.js`: runs only the edited file's tests (Jest, Vitest or pytest).
  Opt-in per project: add the repo's full path as a line in `~/.claude/trusted-test-repos.txt`
  (machine-local, not in git).
- **SessionStart** — `wip-reminder.js`: warns about a leftover `docs/wip/<TICKET>.md`.
- **UserPromptSubmit** — `brief-reply-reminder.js`: keep replies short; says when the last one ran long.

A project with its own `.claude/hooks/<same file name>` wins; the global copy then does nothing.

## Agents (`agents/`)

- **money-reviewer** — read-only review of money code (currency precision, float math,
  mixed currencies, rounding, silent zeros) against the ticket's spec.

## Permissions baseline

- Allowed without asking: `git status`/`diff`/`log`, `uv run pytest`/`ruff`, `npm run test`/`lint`.
- Denied: reading `.env`, `.env.*`, `secrets/`; force-push.
- Project repos may add more in their own `.claude/settings.json`.

## Keeping this in sync

When a skill, plugin, output style or hook is added or removed, update `CLAUDE.md`
in the same sitting. Touch this README only when the restore steps change.
