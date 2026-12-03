# Day 1 — JavaScript Basics

> **Agents/models:** read `MEMORY.md` first, teach with `AGENTS.md` +
> `learning-methodology`, append notes under **Learning log** (do not delete the
> concept sections), then update `MEMORY.md`.
>
> Study notes. Practice code lives in `day1.js` (run: `node day1/day1.js`).
> Levels: **L1** = understood (explain + predict) · **L2** = practiced (write
> without copying) · **L3** = independent (apply to a new problem).
> Fill the **My words** and **Level** lines yourself — the mentor scores only
> real evidence.

---

## 1. What is JavaScript?

**Analogy:** A web page is a body. HTML is the skeleton, CSS is the skin and
clothes, JavaScript is the muscles and brain — it makes things *move* and
*react*.

**Plain explanation:** JavaScript is a programming language that runs inside a
host (browser or Node.js). It reads data, makes decisions, and changes things
based on input.

```js
const name = "Jai";
console.log(`Hello, ${name}!`); // Hello, Jai!
```

**Gotcha:** JavaScript is single-threaded (one call stack), so long loops block
everything until they finish.

- **My words:**
- **Level:** L?

---

## 2. Engine and runtime

**Analogy:** The **engine** is a car engine (it turns fuel into motion). The
**runtime** is the whole car — engine + wheels + fuel + electronics. The engine
alone can't drive you anywhere.

**Plain explanation:**
- **Engine** (e.g. V8) compiles and executes your JS.
- **Runtime** = engine + host APIs. In the browser you get `document`, `fetch`,
  `localStorage`. In Node.js you get `fs`, `path`, `http`.

```js
console.log(typeof console); // "object"
// console is NOT part of the JS language — the runtime provides it.
```

**Gotcha:** `console.log`, `setTimeout`, and `fetch` are host-provided, not core
language features. That's why `document` is undefined in Node.

- **My words:**
- **Level:** L?

---

## 3. Variables: `let`, `const`, `var`

**Analogy:** A variable is a labeled box. `let` = a box you can relabel/refill.
`const` = a box whose *label* can't be reassigned (but you can still change what
is *inside* a box that holds an object). `var` = an old box that leaks out of
blocks.

```js
let count = 1;
count = 2;              // OK (let can be reassigned)

const user = { name: "Jai" };
user.name = "Surya";    // OK — object contents are mutable
// user = {};           // ❌ TypeError — the binding can't be reassigned

var old = "function-scoped"; // avoid in modern code
```

**Gotcha:** `const` prevents **reassignment**, not **mutation**. Also prefer
`const` by default, `let` only when you must reassign, and avoid `var`.

- **My words:**
- **Level:** L?

---

## 4. Primitive data types & `typeof`

**Analogy:** Primitives are the "atoms" — they can't be broken into smaller
parts. Everything else (objects, arrays, functions) is made of them.

**Plain explanation:** 7 primitives: `string`, `number`, `bigint`, `boolean`,
`undefined`, `null`, `symbol`. Everything else is an `object`.

```js
typeof "hi";        // "string"
typeof 42;          // "number"
typeof true;        // "boolean"
typeof undefined;   // "undefined"
typeof null;        // "object"  ← famous historical bug
typeof [];          // "object"  ← arrays are objects
typeof function(){};// "function"
```

**Gotcha:** `typeof null === "object"` is a bug kept for backward compatibility.
Use `x === null` to check for null.

- **My words:**
- **Level:** L?

---

## 5. Operators

**Analogy:** Operators are verbs — they *do* something to values (add, compare,
combine).

**Plain explanation:**
- Arithmetic: `+ - * / % **`
- Assignment: `= += -= *= /=`
- Comparison: `== != === !== > < >= <=`
- Logical: `&& || ?? !` (short-circuit)

```js
console.log(2 + 3 * 4);      // 14 (precedence)
console.log("5" + 1);        // "51" (string concat)
console.log(true && "yes");  // "yes"
console.log(null || "fallback"); // "fallback"
console.log(0 ?? "fallback");    // 0   (?? only falls back on null/undefined)
```

**Gotcha:** `||` falls back on *any* falsy value (`0`, `""`, `false`), while `??`
only falls back on `null`/`undefined`. Use `??` when `0`/`""` are valid.

- **My words:**
- **Level:** L?

---

## 6. Type conversion vs coercion

**Analogy:** **Conversion** = you deliberately change the label on a box.
**Coercion** = JavaScript silently changes it behind your back.

```js
// Explicit conversion (you do it)
Number("42");  // 42
String(42);    // "42"
Boolean("");   // false

// Implicit coercion (JS does it)
"5" + 1;   // "51"  (+ prefers string when either side is string)
"5" - 1;   // 4     (- forces number)
"5" * "2"; // 10
```

**Gotcha:** The `+` operator is overloaded: if either side is a string it
concatenates. Other arithmetic operators convert to numbers.

- **My words:**
- **Level:** L?

---

## 7. Truthy and falsy values

**Analogy:** A bouncer at a club: some values get in (truthy), some don't
(falsy).

**Plain explanation:** The **only** falsy values are:
`false`, `0`, `-0`, `0n`, `""` (empty string), `null`, `undefined`, `NaN`.
**Everything else is truthy** — including `"0"`, `[]`, `{}`, `function(){}`.

```js
if ([]) console.log("empty array is truthy"); // runs
if ("0") console.log("string zero is truthy"); // runs
if (NaN) console.log("never"); // skipped
```

**Gotcha:** `[]` is truthy, but `[] == false` is `true` because of coercion. This
is why `===` matters.

- **My words:**
- **Level:** L?

---

## 8. Conditionals, ternary, `switch`

**Analogy:** A fork in the road — JavaScript picks one path based on a
condition.

```js
const score = 82;

if (score >= 90) console.log("A");
else if (score >= 80) console.log("B");
else console.log("C");

const label = score >= 50 ? "pass" : "fail"; // ternary

switch (Math.floor(score / 10)) {
  case 9: console.log("A"); break;
  case 8: console.log("B"); break;
  default: console.log("C");
}
```

**Gotcha:** Forgetting `break` in `switch` causes *fall-through* — execution
continues into the next case.

- **My words:**
- **Level:** L?

---

## Non-guessable checks (answer first, then open)

**Check 1 — predict.** What logs, and why?
```js
console.log(typeof null);
console.log("5" - 2, "5" + 2);
console.log(0 || "x", 0 ?? "x");
```
<details><summary>Answer</summary>

`"object"` (historic bug), then `3 "52"` (minus coerces, plus concatenates),
then `"x" 0` (`||` falls back on falsy 0, `??` keeps 0).
</details>

**Check 2 — find the bug.** This is supposed to allow values of `0`. Why does it
wrongly replace `0` with the default?
```js
function withDefault(v) {
  return v || 10;
}
```
<details><summary>Answer</summary>

`0` is falsy, so `||` returns `10`. Use `v ?? 10` so only `null`/`undefined`
trigger the default.
</details>

**Check 3 — refactor.** Rewrite this without `if`:
```js
function fee(isMember) {
  if (isMember) return 5;
  return 20;
}
```
<details><summary>Answer</summary>

`const fee = (isMember) => (isMember ? 5 : 20);`
</details>

---

## Practice (do in `day1.js`)

1. Print all numbers 1–20, but print `"Fizz"` for multiples of 3, `"Buzz"` for
   multiples of 5, and `"FizzBuzz"` for both.
2. Write a `grade(score)` function using `if/else if` that returns `"A"`–`"F"`.
3. Write `describe(value)` that returns `"null"` for `null`, `"array"` for
   arrays, and otherwise `typeof value`. (Hint: `Array.isArray`.)
4. **LeetCode-style — Two Sum (easy version):** given `nums = [2, 7, 11, 15]`
   and `target = 9`, print the two indexes that add up to target. Start with the
   nested-loop version; we optimize it on Day 3 with a `Map`.

## Interview scenario

You review a teammate's code: `if (userInput)` runs the "success" path. A bug
report says entering `0` or an empty string wrongly fails. Explain the root
cause in one sentence and give the safer check.

## Learning log (append below)

<!-- Dated session entries. Per concept: explanation in own words, tiny example,
gotcha, exercise done, Level: Lx — evidence. Then update MEMORY.md. -->

## Open questions / to revisit
-
