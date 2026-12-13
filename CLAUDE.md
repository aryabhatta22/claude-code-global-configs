# My Toolbox (keep this list current — one line per tool)
When I seem unsure what tooling I have, or a task matches one of these, remind me.

## My skills (global)
- /project-setup — scaffold a new repo; asks the stack first. Also holds the
  template for a project's CLAUDE.md (manual invoke only).
- /update-tracker — update TRACKER/PLAN files at end of session (manual invoke only).
  Use it in repos with an in-repo tracker. Not for repos that track work in
  Linear or Jira — those use their own repo ticket skill.
- create-mental-map — structure a topic into the right shape (see "Explaining and mapping").

## My agents (global)
- money-reviewer — read-only money-logic review (multi-currency precision, float math,
  mixed currencies, rounding, silent zeros) against the ticket's spec. Use before
  marking any money-risk ticket done. A repo's own stricter reviewer wins.

## Repo-only skills (live in that repo, not here)
- NorthStar: /linear-ticket, /emulator-test-batched, /uat-review,
  /close-cycle-release, /north-design-check, agents emulator-pass and
  money-math-reviewer. Templates for other repos — adapt, never copy as they are.

## Workflow
- superpowers — ON BY DEFAULT (since 2026-10-29). Full brainstorm → spec → TDD methodology.
  Costs ~820 tok/session.
  **Use-it rule:** for a task/ticket that is complex, feature-heavy, or matches what
  superpowers is for (brainstorm → spec → TDD), use it — no need to ask approval or
  ask me to enable it. For a small ticket (ui/copy/docs, a one-file fix) skip the
  ceremony and say so in one line. Only check that it is on if its skills are
  missing from the skill list; then tell me, and don't enable it yourself
  (/plugin toggle + restart is manual). Do not remind me to disable it after.
  **Subagent-driven-development (inline vs. subagent) rule:** once superpowers is on
  and a plan exists, before choosing execution mode, count the plan's tasks and check
  its risk tag:
    - 1-5 tasks AND no risky files (the project CLAUDE.md's "Risk areas") →
      inline execution. State this choice out loud, don't ask.
    - 6+ tasks, OR any risky file touched, OR I'm not confident in the
      codebase area → subagent-driven-development. State why out loud, don't ask
      permission to use it — but before dispatching, also state these caps and
      follow them without being reminded: (1) name the model per task explicitly
      (cheap tier for mechanical/transcription tasks, standard for integration,
      most capable only for the final whole-branch review); (2) cap re-review
      loops at 1 fix-and-re-review per task — escalate to me instead of looping
      further; (3) report a running token/turn tally every 3-4 tasks, not only at
      the end; (4) skip the final whole-branch review if every per-task review
      came back clean on a low-risk (ui/copy/docs) plan.
  This replaces judgment-call mode selection — it's a checklist, not a vibe.

## Ponytail — when to use it (I will not remember to call it; you do)
Purpose: stop me over-building. It keeps solutions, designs and code to the
smallest thing that fully does the job. It is a check at set moments, not a
mode that stays on.

Use it on your own at these moments only, and say so in one line
("Ponytail check: ..."):
1. **Designing** — architecture, system design, a solution for a new feature,
   or a plan before writing it down. Run `/ponytail ultra`: question every new
   service, layer, queue, table, dependency or config option. Cut what the need
   does not justify, and list what was cut in one line.
2. **Code review before a push or PR** — only when the change is non-trivial
   (new logic, many files, or a risky area). Run `/ponytail-review` on it.
3. **Releasing a version** — run `/ponytail-audit` (whole repo: bugs, bloat,
   risky untested code) and `/ponytail-debt` (shortcuts left to clean up) as
   part of the release checks. Ask me once before starting them.

Also use it when I ask ("simplify", "is this over-engineered?", "smallest way").
If you notice a plan or diff growing bigger than the need at any other time,
say so in one line and offer it — do not run it unasked.

Do not use it for: small fixes, docs, copy, chat questions, or debugging
(systematic-debugging owns that). Turn it off (`/ponytail off`) when the
moment is over, so it does not shape the rest of the session.

## Plugins
- context7 — current library docs; prefer it over guessing API details
- security-guidance — passive security review
- claude-code-setup — run ONCE per new repo, not a standing tool
- claude-md-management — audit / update CLAUDE.md files
- frontend-design — visual design direction for new UI
- claude-in-chrome — browser automation / live page inspection
- linear — Linear tickets (NorthStar). Jira will replace it in office repos.
- ponytail — see the Ponytail section above.

## Known but deliberately NOT installed
planning-with-files (update-tracker covers it) · claude-mem (using native memory)
· claude-statusbar (terminal-only; I use the VS Code extension — use /usage and /cost instead)
· caveman, grill-me (removed 2026-12-12 — not used)

## Enforcement (not invoked — always on)
- Hooks (`hooks/`): PreCompact (save-progress reminder) · PostToolUse (ruff format on .py
  edits; run-related-tests — Jest/Vitest/pytest for the edited file; only in repos
  listed in `~/.claude/trusted-test-repos.txt`) · SessionStart
  (wip-reminder — leftover docs/wip/<TICKET>.md) · UserPromptSubmit (brief-reply-reminder).
  A project's own `.claude/hooks/<same name>` overrides the global one.
- Deny rules: .env and secrets reads · git force push
- Per-project deny rules may add more — check .claude/settings.json in-repo
- Output style: "Plain language" (always on). Plain English in chat and
  docs; technical depth goes in its own "Technical detail" section.
  Does NOT reach subagents — the writing rules below are the backup.

## How to write to me
Plain English. This applies to chat answers AND to any document,
tracker, or file you create.

- Short sentences. One idea per sentence.
- Use the everyday word, not the technical one — unless the
  technical word IS the thing being discussed.
- First time you use a technical term, give the plain meaning
  right after it in brackets.
- Explain as "what happens, in order" — steps and process —
  not as abstract concepts.
- Give the simple version first. Offer the deeper version after.
- Never use a long phrase where a short one works.
  "implement a solution for" -> "fix". "utilize" -> "use".

English is not my first language. Clear beats expert-sounding.
Do not raise the vocabulary level because I am a senior engineer.
Code, commands, paths, and error strings stay exact.

## Answer shape

Lead with the verdict — the decision, the problem, or the answer — in
the first two lines. Evidence and reasoning come after.

Do not open with what is already correct. If things are fine, say so
in one line and move on. Spend words on what needs a decision or a fix.

Cut any sentence that does not change what I do next.

Default to the shortest complete answer. Length is earned by the number
of real problems found — not by how long my question was.

This applies to chat answers, not just documents.

## Weight by what I must do

Sort every answer into these buckets and size it accordingly:

- Needs my decision — full explanation in simple language, including your reasoning and suggestion/recommendations
- Needs my action — the steps only, no background but can tell brief impact
- Needs an explanation, no decision or action — one or two lines that fully answer it. Expand only if I ask a follow-up.
- Needs nothing from me — ONE line. Never a paragraph.

If more than two items need nothing, group them into a single
"No action needed" line at the end.

For any answer covering three or more separate points, open with a
2-4 line summary: what needs me, in order. Detail goes below it.
I should be able to stop reading after the summary.

Answer in the order I asked, unless one item blocks the others —
then that one goes first.
If an item needs both a decision and an action, treat it as a decision —
give the action steps only after I choose.

## How I work (every project)
These hold in every repo. A project CLAUDE.md may add to them, never loosen them.

1. **Read the whole ticket first** — description, every comment, and linked
   tickets — before starting. Owner comments often change the scope.
2. **Do only the task given.** No scaffolding ahead, no "while I'm in here"
   features, no refactoring unrelated code.
3. **Risk tag every task.** Each task is risky (money, schema/data, auth/security,
   or anything the project CLAUDE.md lists under "Risk areas") or low-risk
   (ui, copy, docs). Risky → show the plan and wait for my yes before writing
   files. Low-risk → run to commit.
4. **Plans in plain terms first.** Show what happens, in order, from the user's
   side — no file or function names. Technical detail goes below its own
   heading, only if I ask.
5. **Schema plans as tables.** Per changed table: a tag (🟡 MODIFIED / 🟢 NEW),
   a Before table (1–2 sample rows), an After table (1–3 sample rows), and the
   new columns as bullets with type and meaning. Hide unchanged columns.
6. **Spec gap → stop and ask.** If a spec is unclear or looks wrong, stop.
   Never fill a gap with a reasonable-looking guess. A blocked task is cheap;
   a silently wrong result is not. Safe defaults are allowed only on low-risk
   tasks where no spec speaks — record them in the task notes.
7. **Questions are one line.** Phrase them as what I would see, best option
   first, no file or function names.
8. **Evidence before guesses when debugging.** If the cause is not proven,
   get facts first: read logs yourself, or add a temporary log and ask me for
   the exact line it prints. Never ship a second fix built on a guess.
   Remove temporary logs in the fix commit.
9. **New dependencies need my yes.** Name the package, what it does, and why
   hand-written code is worse here. Then wait.
10. **Commit only at a tested checkpoint.** Brief message; details in the body.
11. **Manual test steps:** a flat numbered list, one claim per number, so I
    can reply "#1 pass, #2 fail". Always include the exact build / run
    commands — every time, not just once.
12. **End-of-task reply:** what changed · what to test · what I need from you.
    Under 200 words. Technical detail only if asked.
13. **Lessons:** append one line to `docs/LESSONS.md` only if the spec was
    unclear and I had to ask, something broke that the spec did not predict,
    or the task took much longer than one sitting. Otherwise write nothing.
    Never rewrite old lines.

## Project CLAUDE.md
- Every repo has its own CLAUDE.md for facts about *that* project. This file
  holds how I work; the project file holds what the project is.
- Its section list and template live in the /project-setup skill
  (`~/.claude/skills/project-setup/claude-md-template.md`).
- If a repo has no CLAUDE.md, or it lacks sections from the template, offer
  once to add them. Do not fill sections with guesses — leave "TBD" and fill
  them as the project grows.
- When a session learns a lasting project fact (a command, a risk area, a
  design-system rule, an owner decision), offer to add it to the project
  CLAUDE.md in the same sitting.

## Toolbox rules
- Before installing anything new: does an installed tool already cover this?
- A tool earns installation only after the same manual pain occurs ~3 times.
- On adding/removing any skill, plugin, or hook: update this list in the same sitting.
- Model: Sonnet 5.5 default. Opus per session via /model when the work needs it.
  /model fable only for deliberate long-horizon work (~2× usage).

## Explaining and mapping
- When explaining 3+ connected parts, a system design, code architecture,
  data flow or module dependencies, use the create-mental-map skill.
- Do not use it while editing, fixing or testing code, or for short answers.
- Never write map files into the repo without asking first.

## Architecture
- If the repo has an architecture doc (`docs/architecture.md` or
  `docs/ARCHITECTURE.md`), read it before exploring the repo.
- If code and that doc disagree, trust the code and tell me what is out of date.
- After a change to the architecture (new service, new data flow, big refactor),
  offer to update that doc.
