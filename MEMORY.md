# Learning Memory — ODIN MERN 30-Day

> **Read this first. Update this last.** This file is the single source of truth
> for where the learner stopped and what to do next. Any agent/model must resume
> from here instead of guessing.

- **Last updated:** 2026-12-03
- **Current phase:** Phase 1 — JavaScript fundamentals
- **Current position:** Day 3 — callbacks + `.find()` discussed (unverified);
  starting `.map()`
- **Next action:** Teach `.map()`, then Jai solves **Exercise 1** (tax prices) in
  `day3/day3.js`. Review his code before moving to `.filter()`.
- **Git identity:** Jai Surya `<jaisuriya2202@gmail.com>` (must stay this)

---

## Status board

| Day | Topic | Material | Attempted | Verified level | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | JS basics | built (`day1/day1.js`, `day1/day1.md`) | no | unassessed | 6 exercises + 3 diagnostic checks |
| 2 | Functions | built (`day2/day2.js`, `day2/day2.md`) | no | unassessed | notes expanded: 6 function forms + scope/hoisting/callbacks |
| 3 | Arrays & callbacks | in progress (`day3/day3.md`, `day3/day3.js`) | partial | unassessed | callbacks + `.find()` discussed; `.map()` next |
| 4–30 | Phases 1–6 | concept checklists created | no | unassessed | `dayN/dayN.md` ready for agents to append notes |

## Concept levels (evidence only — never from intent)

| Concept | Day | Level | Evidence | Date |
| --- | --- | --- | --- | --- |
| Callback functions | 3 | unassessed | introduced; passing a function as an argument discussed; no code review | 2026-12-03 |
| .find() | 3 | unassessed | practised in prior session; callback/element flow discussed; not independently verified | 2026-12-03 |
| Functions as values (pass vs call) | 2–3 | L2 — wrote 3-call and 4-call callback functions from scratch; fixed the missing fourth call after feedback (`512` with `n*4`). Next: transfer to `.map`. | 2026-12-03 |
| Hoisting timing | 2 | not mastered | answered `5` for `console.log(a); var a = 5;` (correct `undefined`), then `undefined` for the `let` case (correct `ReferenceError`) — var/let hoisting still swapped. Re-explained TDZ. Needs re-check. | 2026-12-03 |
| Arrow bodies (implicit vs block return) | 2 | unassessed | unfamiliar with implicit return; explained; not practised yet | 2026-12-03 |

Levels: **L1** understood (explain + predict) · **L2** practiced (write from
scratch, fix a bug) · **L3** independent (transfer + trade-offs).

## Session log

### 2026-12-03 — Living JS rulebook added
- Created `JS-RULES.md` (root): rule → example → gotcha for variables, hoisting,
  TDZ, function forms, params/args, return-vs-log, scope, defaults, callbacks;
  `.map()` marked ⚠️ in progress.
- Made it mandatory: `AGENTS.md` §0 (skim at start), §1 (update at end),
  §7 (repo convention); mirrored in the `learning-methodology` skill.
- No mastery changes. Next action unchanged: `.map()` practice in `day3/day3.js`.

### 2026-12-03 — Day 2 notes expanded (function forms)
- Rewrote `day2/day2.md` to cover the six function forms: declaration,
  expression, arrow (block vs implicit return), IIFE (basics), generator
  (later), async (later).
- Kept and integrated the existing params, return-vs-log, scope, hoisting,
  default-parameter, and callback notes.
- Added: comparison table, "don't confuse classifications", priority table, and
  a diagnostic recognition quiz (not mastery evidence).
- No mastery changes — Day 2 is still unassessed; `applyTwice` not yet reviewed.
- Current position unchanged: Day 3, `.map()` next.

### 2026-12-03 — Day 3 state sync (from learner report)
- Current position corrected from Day 1 to Day 3.
- Previously covered (per learner): callback functions (introduced), passing a
  function as an argument (introduced), `.find()` (practised), how `.find()`
  passes elements to the callback (discussed), what `.` means in
  `scores.find()` (discussed).
- Not yet done: `.map()`, `.filter()`, method differences, independent coding
  exercises.
- Mastery: **unverified** — statuses are conversation history, not assessed
  levels. No code was reviewed.
- Next action: teach `.map()`, then Exercise 1 in `day3/day3.js`.

### 2026-12-03 — repo + materials setup
- Restructured repo to `dayN/dayN.js` + `dayN/dayN.md`.
- Created `AGENTS.md` (universal rules), `CLAUDE.md` (Claude shim), this
  `MEMORY.md`, and `.opencode/skills/learning-methodology/SKILL.md`.
- Created `.opencode/skills/mern-30-day-mentor/SKILL.md` (30-day roadmap).
- Built Day 1 and Day 2 notes + exercises.
- Created `day3/` … `day30/` with concept-checklist `dayN.md` files ready for
  agents to append notes. Day 1/2 have full notes; Day 3–30 are skeletons.
- **No exercises attempted yet — no concept is learned yet.**
- What failed / shaky: nothing attempted, so nothing verified.
- Open questions: none yet.

## Update format (copy this for each session)

```
### YYYY-MM-DD — <topic>
- Taught:
- Learner did (exact exercises/code):
- Evidence:
- Level changes (old -> new + why):
- Still shaky / failed:
- Open questions:
- Next action:
```

Then update the header, status board, and concept levels above.

## Rules for updating (never violate)

- Do not mark a level up because the learner said "yes" or "I understand".
- If he needed heavy hints, record that and keep the lower level.
- If he cannot explain his own working code, it is not Level 2.
- If a later session shows a gap, lower the level and write why.
- One concrete `Next action` only — the very next step, not a list.

## Learner preference updates (append as observed)

- **2026-12-03 — "one thing at a time":** stop bundling concept + contrast +
  check + exercise. Give exactly one next action (one check OR one exercise)
  per turn, then wait. Mirrored into `AGENTS.md` §2.8 and the
  `learning-methodology` skill.
- **2026-12-03 — living rulebook:** keep `JS-RULES.md` updated in parallel with
  lessons so the learner can review all rules in one place. Mirrored into
  `AGENTS.md` and the `learning-methodology` skill.

## Open questions / to revisit

- Verify `.find()` with a small independent coding task before marking it
  complete (it is currently "practised" but unassessed).
- 2026-12-03: arrow-function shorthand was unfamiliar — `(n) => n * 2`
  (implicit return) vs `(n) => { return n * 2; }` (block body). Teach the
  difference explicitly before relying on it.
- Current bottleneck: **functions as values / callback wiring** (passing `double`
  vs calling `double()`; how callback parameters receive elements). Verify with
  `applyTwice` before advancing `.map()`.
- 2026-12-03: learner states "I can understand by seeing but I can't do it" —
  confirms the recognition-vs-application gap. Shift from explanation to
  independent coding tasks; keep each task one small variation of the pattern.
- No independent code has been written or reviewed yet — everything is
  recognition-level until an exercise is attempted.
