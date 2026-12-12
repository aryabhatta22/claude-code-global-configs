# Code and system topics

Read this when the map is about code, a repo, system design, data flow or tests.

## 1. Grounding rule (most important)
- Build the map from what you actually read: files, imports, calls, configs, schemas, logs.
- Put `file:line` (or file name) next to each item that came from code.
- Anything you did not confirm in code gets the label `(inferred)`.
- For a design not yet built (pure system-design discussion), say so in the verdict line. There is no code to cite, so label choices as `(proposed)`.
- If the repo is large and reading it would fill the context, hand the reading to a subagent and ask it to return only facts with file references. Build the map from those facts.

## 2. Code and system shapes
Pick by how the pieces connect, same as the main table.

| Question being answered | Shape |
|---|---|
| What depends on what? | Module dependency graph |
| What runs when X is called? | Call chain (steps) |
| Where does this data come from and go? | Data flow / lineage |
| What happens to one request, end to end? | Request lifecycle (swimlanes: client, API, DB, queue) |
| What states can this object be in? | State machine |
| What breaks if I change X? | Blast-radius hub (X in centre, callers around it) |
| What is tested, what is not? | Test matrix (features × unit / integration / e2e) |
| Why did this fail? | Failure cause chain |
| Which option (library, pattern, design)? | Comparison table on the same criteria |
| How is the system split? | Layers (UI → API → services → storage) |

## 3. Mermaid (diagram written as text)
Use when an indented tree or arrows get messy. Keep it small: max ~15 nodes per diagram; split bigger ones.

```mermaid
flowchart LR
  UI[Web UI] --> API[API service]
  API --> DB[(Postgres)]
  API --> Q[[Queue]] --> W[Worker]
```

Useful types: `flowchart` (dependencies, data flow), `sequenceDiagram` (request lifecycle), `stateDiagram-v2` (state machine), `erDiagram` (data model).

## 4. Docs rules
- Maps belong in doc files: `README.md`, `docs/ARCHITECTURE.md`, module-level docs.
- Inline code comments stay short and explain "why". No diagrams in comments, except a small ASCII state machine in a genuinely tricky module.
- Every kept map starts with: `Last updated: <date> · commit <short hash>`.

## 5. Living architecture doc
Only when the user has approved one for a project.

```
docs/architecture.md    ← source of truth: Mermaid + short notes, committed
docs/architecture.html  ← generated view, never hand-edited (optional)
```

Contents of `docs/architecture.md`, in this order:
1. One-line purpose of the system.
2. Layers or main components map.
3. Key data flows (1–3 diagrams).
4. Important decisions and why (one line each).
5. Known weak spots / open questions.

Update it when the architecture changes: new service, new data flow, big refactor. Not after every commit. When code and doc disagree, the code wins; fix the doc and say what changed.

## 6. Where files go
- One-off maps: temp folder, never inside `src/`.
- Kept maps: `docs/`. Ask before creating or overwriting any file in the repo.
