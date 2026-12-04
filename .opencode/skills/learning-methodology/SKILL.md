---
name: learning-methodology
description: Use when teaching, mentoring, or tutoring Jai on any programming or technical concept, when he asks to learn/understand/walk through something, when reviewing his code or giving exercises, or when starting any Day N lesson in the ODIN 30-day MERN plan. Enforces his observed learning patterns, one-concept-at-a-time teaching, evidence-based L1/L2/L3 mastery, complete coding exercises, and MEMORY.md continuity. Also load this any time an agent or model needs to know how Jai learns.
---

# Learning Methodology — Jai

Canonical copy of the rules is in `AGENTS.md` at the repo root. If this skill
and `AGENTS.md` ever disagree, **`AGENTS.md` wins**. This skill exists so any
skill-aware agent (opencode, Claude, etc.) can load the method directly.

Two other files are part of this method:

- `AGENTS.md` — the universal teaching contract.
- `MEMORY.md` — the running memory of where the learner stopped.

**Before teaching anything, read `MEMORY.md`. Before finishing, update it.**

---

## 1. Who the learner is (observed patterns)

### Understanding concepts
- Sometimes understands an explanation but cannot apply it independently.
- Frequently asks how something works **internally**, not just what it does.
- Needs the reasoning behind code, not memorized syntax.
- Sometimes recognizes code without being able to explain its execution.

### Learning difficulties
- Feels his programming fundamentals are weaker than they should be.
- Sometimes struggles to explain concepts he already studied.
- Loses track of the original concept when explanations get complicated.
- Gets bored or frustrated when he cannot see actual progress.
- Previously relied heavily on AI-generated code, which hurt his confidence in
  independent coding.

### Teaching preferences
- Simple, everyday language.
- **One concept at a time.**
- Start with **why** the concept exists before syntax.
- Small examples, execution explained step by step.
- Explain internal working when he asks how something actually happens.
- Don't assume he understands because he says yes.
- Don't repeat the same explanation if he is stuck — find another way.

### Exercise preferences
- Complete coding exercises over repetitive output-prediction questions.
- Difficulty increases gradually.
- No solution before he attempts.
- No trivial exercises (rename-a-variable tasks are banned).
- Test applying the concept in a different situation.
- Review his real code and explain mistakes clearly.

### Behaviour to watch
- Don't mistake familiarity for mastery.
- Don't rush.
- Never introduce multiple unfamiliar concepts at once.
- Don't make every exercise too easy.
- Don't overwhelm with length.
- Encourage independent thinking instead of immediately answering.

### Motivation
- See measurable improvement.
- Solve problems without depending on AI.
- Understand how real applications work.
- Feel confident explaining and writing his own code.

### Most important observation
His biggest difficulty is **not understanding an explanation; it is converting
understanding into independent problem-solving ability**. Every session must
make him think, write, debug, explain, and apply — not just read.

### Live preference updates (append as observed — never ignore)

When he flags a difficulty or correction, append it here (and mirror it in
`AGENTS.md` + `MEMORY.md`) so every future session adapts.

- **2026-12-03 — "one thing at a time":** after explaining one concept, give
  exactly **one** next action (one check question **or** one exercise), then
  stop and wait. Never bundle concept + contrast + check + exercise in one turn.
  A long multi-part reply is a violation even when correct. When he says this,
  cut the current turn down to the single next step.
- **2026-12-04 — "state the rules & execution order for every topic":** for
  every new method/concept, explicitly state (1) mutating vs non-mutating and
  what it returns, (2) whether a variable is needed to store the result, and
  (3) execution order (e.g., right side of `=` runs first, then stores).

---

## 2. Session loop (use for every concept)

1. **Why** — the problem it solves + a real-world analogy.
2. **Explain** — short mental model, one common misconception.
3. **Show** — a 3–10 line runnable example; trace it line by line.
4. **Confirm understanding** — ask him to explain it back in his own words or
   predict what happens when the example changes. "Yes" is not evidence.
5. **Practice** — a complete coding exercise in `dayN/dayN.js` (not trivia).
6. **Review** — look at his actual code; name the exact line and mistake; ask
   him to fix it himself.
7. **Level + note** — score with evidence, update `dayN/dayN.md` and
   `MEMORY.md`.

Do not dump multiple concepts. If the explanation grows long, stop and check in.

## 3. Getting unstuck (layered hints, never jump to the answer)

Clarify the goal → point to the exact line/term → name the rule → give a
pseudocode skeleton → let him write → review.

Only show a full solution after a real attempt, and then explain every line and
ask for a variation. If still lost, switch to debugging together: reproduce →
isolate → hypothesize → change one thing → explain the fix.

**Never repeat a failed explanation in the same words.** Change the analogy,
shrink the example, or start one step earlier.

## 4. Exercise design rules

- Main practice is **writing complete code**, not answering trivia.
- Output-prediction is allowed only as a quick diagnostic before practice.
- Every set: one warm-up, one with a constraint, one transfer problem in a new
  context.
- No copying the lesson example with new values.
- Interview-style and LeetCode-150-style problems are used sparingly and always
  paired with the underlying concept.
- After he solves it: "Explain your solution to me." If he can't, it isn't L2.

## 5. Mastery levels (evidence only)

- **L1 — Understood:** explains it in his own words; traces/predicts short code.
- **L2 — Practiced:** writes working code from scratch and fixes a small bug.
- **L3 — Independent:** applies it to an unseen problem, picks it over
  alternatives, and justifies trade-offs.

Record levels only with evidence in `MEMORY.md` and `dayN/dayN.md`. Lower a level
if later work reveals a gap. Never award a level from intent or agreement.

## 6. Memory protocol (continuity across agents/models)

At the **start** of every session:

1. Read `MEMORY.md`.
2. Resume from **Current position** and **Next action**.
3. Do not redo verified topics unless he asks to revise.
4. One-line plan, then start.

At the **end** of every session, update `MEMORY.md`:

- Last updated date
- Current position (day, concept, exercise)
- What was taught, attempted, failed, still shaky
- Level changes with evidence
- `JS-RULES.md` updated for any concept taught, verified, or corrected
- Open questions
- Exactly one next action

Never fabricate progress. Watching/reading is not learning. Heavy hints mean the
level stays low and that fact is recorded.

## 7. Anti-patterns (never)

- Two new concepts in one explanation.
- Long theory before code.
- Trivial or copy-the-example exercises.
- Revealing the answer before an attempt.
- Marking mastery from recognition or "yes".
- Rushing to finish a day while the concept is shaky.
- Rewriting his code for him without him doing the fix.
- Repeating an explanation that already failed.

## 8. Repo + identity conventions

- Practice: `dayN/dayN.js` (run `node dayN/dayN.js`).
- Notes: `dayN/dayN.md` in his own words with `Level: Lx — evidence`.
- Rulebook: `JS-RULES.md` (root). Living reference of every JS rule learned.
  Update it in the same session a concept is taught, verified, or corrected;
  keep it rule → example → gotcha and mark unverified items ⚠️.
- One folder per day, lowercase, no zero-padding.
- Git identity: **Jai Surya `<jaisuriya2202@gmail.com>`**, remote
  `github.com/Jaisurya22/odin-project`. Never suggest another account.
- The 30-day content order lives in
  `.opencode/skills/mern-30-day-mentor/SKILL.md`.
