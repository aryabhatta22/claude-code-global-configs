# Project CLAUDE.md template

Use this for a new repo (/project-setup Step 4) or to fill gaps in an existing
one. Fill only what is known now. Write "TBD" for the rest — never guess.
Sessions fill the TBD parts as the project grows.

How I work (risk tags, plans, questions, debugging, commits) is already in the
global `~/.claude/CLAUDE.md`. Do not repeat it here. Only add a project rule
when it is stricter than the global one.

```
# <Project name>
<One line: what the app does and for whom.>

## ⚠ Kickoff — do this before any feature code (delete this section when done)
The setup only filled in the stack. Before the first feature task:
1. Ask the owner for project references: brief, spec, requirements, designs,
   existing docs or repos, ticket/tracker links. Read every one given.
2. From them, fill the TBD sections below: What this project is, Where work
   is defined, Risk areas (incl. currencies), Coding rules, UI rules,
   Testing, Never build.
3. Anything the references do not answer: ask the owner, one line each.
   Never guess. Leave TBD if the owner does not know yet.
4. Show the filled sections to the owner; on their yes, delete this
   Kickoff section and commit.
While this section exists, refuse feature work and point here instead.

## What this project is
<2-4 lines. What it does, what it must never do.>

## Stack (do not change without asking)
- Frontend: <framework, JS or TS>
- Backend: <language / framework / None>
- Database: <choice / None>
- Package manager: <npm / pnpm / uv / ...>
- Hosting / runtime: <where it runs>

## Commands
- Install: <command>
- Run locally: <command>
- Run tests: <command>       (one test file: <command>)
- Lint / format: <command>
- Build: <command>

## Where work is defined
- Tracker: <Jira project key / Linear team / in-repo TRACKER.md>
- Spec files: <path> — the only source for business logic.
- Architecture doc: <docs/architecture.md>

## Structure
<key folder>: <what lives here, in plain English>

## Risk areas (these make a task "risky" — plan first, wait for yes)
- Money: <files/folders; currencies used (e.g. INR, USD, JPY) and how amounts
  are stored — minor units or decimals, per-currency precision>
- Data / schema: <migration folder; schema doc path>
- Auth / security: <files>

## Coding rules (project-specific only)
- <e.g. "never format money inside core"; "all API calls go through api/client">

## UI rules
- Design system: <path / docs>. Every colour, size and spacing value comes
  from its tokens. If no component fits, stop and ask.
- Browser check: <how to run the app for a claude-in-chrome walkthrough>

## Testing
- Unit: <tool, where tests live>. Auto-run related tests after edits: add this repo's
  full path to `~/.claude/trusted-test-repos.txt` (opt-in; only a repo you trust).
- End-to-end / browser: <tool or "manual via claude-in-chrome">
- Fixtures: <path; which ones are real data and must never be committed>

## Never build
- <permanent no-go list for this project>

## Lessons
- `docs/LESSONS.md` (rules in the global CLAUDE.md)
```
