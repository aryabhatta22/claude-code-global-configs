---
name: "create-mental-map"
description: "Structure information into the shape that matches how its pieces relate (tree, steps, layers, table, cause chain, network, etc.) and pick the right display. Use when asked to structure, map, organise or break down a topic, when learning a new topic, or when explaining something with 3+ connected parts such as a system design, code architecture, data flow or module dependencies."
---

# Create Mental Map

Goal: show the whole map first, then the details. The shape comes from how the pieces relate, not from a fixed list.

## When to use
- Learning or explaining a new topic or domain.
- Breaking down a system, process or architecture.
- Explaining how code, services or data connect.
- Comparing several options on the same points.
- Making a decision with conditions or trade-offs.
- Finding causes of a problem.
- Mapping people, teams or parts and how they connect.
- Revising a topic so it can be recalled later.
- Writing architecture or module docs (README, ARCHITECTURE.md).

## When not to use
- Quick facts, yes/no answers, or anything under ~5 lines.
- Drafting emails, messages or posts.
- Writing, editing, fixing or testing code (the act itself).
- Inline code comments: keep those short and about "why".
- Personal or emotional conversations.
- When the user has already asked for a specific format.
- Fast back-and-forth discussion, where structure slows things down.

## Code and system topics
If the topic is code, a repo, system design, data flow or tests, also read `code-systems.md` in this skill folder before building the map. It adds code shapes, the grounding rule and the docs rules.

## Step 1 — Find the relationship
Ask: "How do these pieces connect?" The answer picks the shape.
This table is examples only, not a closed list. If nothing fits, combine shapes (e.g. a tree whose leaves are steps) or make a new one, and say why in one line.

| How pieces connect | Shape |
|---|---|
| Kind of / part of | Tree |
| Before / after | Steps or timeline |
| Repeats | Cycle |
| Built on top of | Layers (stack) |
| Same questions for many items | Table |
| Two forces trade off | 2×2 grid |
| Causes | Cause chain |
| Choice depends on conditions | Decision tree |
| Many links in all directions | Map of links (network) |
| Between two extremes | Scale |
| Who does which step | Swimlanes (steps × people) |
| Overlap | Overlap (Venn) |
| One centre, many related items | Hub |

## Step 2 — Pick the display
Use the cheapest display that shows the relationship clearly. Move up only when needed. Use only the options this environment has.

**In claude.ai chat:**
1. Markdown in chat — default. Tables, numbered lists, indented trees in a code block, arrows (A → B → C).
2. Chart — numbers over time or numbers to compare.
3. Inline diagram — when markdown gets messy: many crossing links, cycles with branches, swimlanes, a 2×2 where position matters.
4. Whiteboard — when the map will be kept, grown or rearranged over time.
5. Interactive page — when the structure is too big to see at once (3+ levels or 20+ items) and needs exploring.

**In Claude Code (terminal or VS Code):**
1. Markdown in the reply — default. Indented trees and arrows in a code block, tables.
2. Mermaid block (diagram written as text) — when markdown gets messy. One-off maps go in a temp file (e.g. `/tmp/maps/<topic>.md`); maps meant to be kept go in the repo's `docs/`.
3. Single-file HTML page — only for 20+ nodes that need exploring, or a generated view of a kept architecture doc. Never hand-edit it; regenerate it from the source `.md`.

Rules:
- Whiteboard, interactive page, and any file written into the repo: suggest in one line with the reason, and build only after the user approves.
- If a display option is not available, fall back to markdown.
- For learning, prefer a static map the user can redraw from memory over an interactive one.

## Step 3 — Build the answer
1. Verdict in one line.
2. The map: one main shape, 3–7 items per level, max 3 levels.
3. Details under each item. Plain words. Explain jargon in brackets the first time.
4. One action at the end, if there is a real one.

## Do
- Use one relationship type per shape.
- Label items with plain words; add the "so what" next to an item when it matters.
- In chat, keep markdown shapes under ~60 characters wide so they read on a phone.
- Check before sending: could the user redraw the map from memory in one minute?

## Don't
- Force a tree on topics where things link many ways.
- Mix "kind of" and "next step" in one tree.
- Use a shape for only 2–3 items.
- Nest deeper than 3 levels.
- Write shape names as headings ("Tree:"). Just show the shape.
- Say the same thing in prose and in the shape.
- Add shapes or visuals for decoration.
