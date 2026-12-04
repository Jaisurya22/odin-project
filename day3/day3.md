# Day 3 — Arrays and Callbacks

> **Agents/models:** read `MEMORY.md` first, teach with `AGENTS.md` +
> `learning-methodology`, append notes under **Learning log** (do not delete the
> checklist), then update `MEMORY.md`. Practice code: `day3/day3.js`.

## Concepts to learn
- [ ] Array creation and accessing elements
- [ ] Array indexing
- [ ] Array length
- [ ] Adding/removing elements: push, pop (not yet); shift, unshift (covered, unassessed)
- [ ] slice() and splice()
- [ ] indexOf() and includes()
- [ ] Callback execution and parameter passing
- [ ] forEach()
- [x] map()
- [x] filter()
- [ ] find() (L2) and findIndex() (covered, unassessed)
- [ ] some() and every()
- [ ] reduce()
- [ ] Method chaining
- [ ] Mutating vs non-mutating methods
- [ ] Sorting arrays with sort()

## Learning log (append below)

<!-- Per concept, copy:
### <Concept> — <YYYY-MM-DD>
- My explanation (own words):
- Tiny example:
- Gotcha:
- Exercise done:
- Level: L? — evidence:
-->

### Session state sync — 2026-12-03
- Callbacks: introduced; function passed as an argument discussed. Not verified.
- `.find()`: practised; discussed how elements reach the callback, what the
  `score` parameter is, what `.` means in `scores.find()`, and why it returns
  the matching element. Not independently verified.
- `.map()`: next — not started.
- Level: unassessed (conversation history only, no code review yet).
- Next: learn `.map()`, then solve Exercise 1 in `day3.js`.

### `.map()` — 2026-12-04
- My explanation (own words): `.map()` goes through every item in an array, runs a callback on each one, and gives back a new array with the results. The original array stays the same.
- Tiny example: `prices.map((price) => price + (price / 10))` turns `[100, 250, 40]` into `[110, 275, 44]`; `prices` is still `[100, 250, 40]`.
- Gotcha: in a block-bodied callback you must `return` the new value; in a concise body `(price) => price + (price / 10)` you don't use `return` or `{}`. Don't mix both.
- Exercise done: Exercise 1 tax prices — `withTax = [110, 275, 44]`.
- Level: L2 — evidence: wrote the `.map()` callback from scratch; fixed concise vs block syntax error; output verified with `node day3/day3.js`.

### `.filter()` — 2026-12-04
- My explanation (own words): `.filter()` goes through every item, runs a callback on each, and keeps only the ones where the callback returns true. It gives back a new array; the original stays the same.
- Tiny example: `prices.filter((p) => p < 200)` on `[100, 250, 40]` keeps `100` and `40`, drops `250`, giving `[100, 40]`; `prices` is still `[100, 250, 40]`.
- Gotcha: the callback must return `true` or `false`. Don't return the element itself.
- Exercise done: `cheap = prices.filter((p) => p < 200)` → `[100, 40]`.
- Level: L2 — evidence: wrote the `.filter()` callback from scratch; output verified with `node day3/day3.js`.

### `.find()` — 2026-12-04
- My explanation (own words): `.find()` goes through every item and returns the first one where the callback returns true. It returns just that one element (or `undefined` if nothing matches). It does not create a new array.
- Tiny example: `prices.find((p) => p > 250)` on `[100, 250, 40]` returns `250` (the first one > 250); `prices` is still `[100, 250, 40]`.
- Gotcha: returns a single element, not an array. Returns `undefined` if nothing matches. Stop as soon as the first match is found.
- Exercise done: `firstCheap = prices.find((n) => n < 200)` → `100`.
- Level: L2 — evidence: wrote the `.find()` callback from scratch; output verified with `node day3/day3.js`.

## Open questions / to revisit
- 
-
