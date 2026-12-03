# Day 2 — Functions

> **Agents/models:** read `MEMORY.md` first, teach with `AGENTS.md` +
> `learning-methodology`, append notes under **Learning log** (do not delete the
> concept sections), then update `MEMORY.md`.
>
> Study notes. Practice code lives in `day2.js` (run: `node day2/day2.js`).
> Levels: **L1** = understood · **L2** = practiced · **L3** = independent.

---

## 1. Function declarations vs expressions

**Analogy:** A **declaration** is a recipe written at the top of the kitchen so
it's ready before cooking starts. An **expression** is buying the pre-made dish
at the exact moment you need it — it doesn't exist until that line runs.

```js
// Declaration — hoisted, can be called before its definition
sayHi(); // works
function sayHi() {
  console.log("hi");
}

// Expression — NOT hoisted (the variable is, but its value isn't yet)
// greet(); // ❌ TypeError: greet is not a function
const greet = function () {
  console.log("hello");
};
```

**Gotcha:** Declaration bodies are hoisted fully. Expression variables are
hoisted but stay `undefined` until that line executes.

- **My words:**
- **Level:** L?

---

## 2. Parameters vs arguments

**Analogy:** Parameters are the empty slots in a vending machine. Arguments are
the coins you actually insert.

```js
function add(a, b) { // a, b = parameters (placeholders)
  return a + b;
}
add(2, 3); // 2, 3 = arguments (actual values)
```

**Gotcha:** Extra arguments are ignored; missing parameters are `undefined`
(unless you use default parameters).

- **My words:**
- **Level:** L?

---

## 3. `return` vs `console.log`

**Analogy:** `return` hands a finished product back to the customer.
`console.log` just writes a receipt for you to look at — the customer gets
nothing.

```js
function withReturn() {
  return 5;
}
function withLog() {
  console.log(5); // prints, but returns undefined
}

const a = withReturn(); // a === 5
const b = withLog();    // b === undefined
```

**Gotcha:** A function without `return` returns `undefined`. `return` also stops
the function immediately — code after it never runs.

- **My words:**
- **Level:** L?

---

## 4. Arrow functions

**Analogy:** Arrow functions are the "shorthand" version of a function — same
job, shorter writing.

```js
const add = (a, b) => a + b;          // implicit return
const square = (n) => { return n * n; }; // explicit return
const double = (n) => n * 2;          // one param: parens optional
```

**Gotcha:** Arrow functions do **not** have their own `this` (they inherit it)
and cannot be used as constructors. That matters a lot in React and in object
methods.

- **My words:**
- **Level:** L?

---

## 5. Anonymous functions

**Analogy:** A function without a name is like a temp worker — useful on the
spot, not on the payroll.

```js
const nums = [1, 2, 3];
const doubled = nums.map(function (n) { // anonymous here
  return n * 2;
});
// arrow version, also anonymous:
const doubled2 = nums.map((n) => n * 2);
```

**Gotcha:** Anonymous functions are fine as callbacks, but named functions show
up in stack traces and are easier to debug.

- **My words:**
- **Level:** L?

---

## 6. Scope: global, function, block

**Analogy:** Scope is "who can see the box." A global box is on the street; a
function box is inside a room; a block box is inside a drawer.

```js
const globalVar = "global";

function room() {
  const functionVar = "function"; // visible anywhere in the function
  if (true) {
    const blockVar = "block"; // only inside this { }
    var leaked = "leaks out of the block"; // var ignores block scope
  }
  console.log(blockVar); // ❌ ReferenceError
  console.log(leaked);   // ✅ works
}
```

**Gotcha:** `let`/`const` are **block-scoped**; `var` is **function-scoped** and
leaks out of `if`/`for` blocks. Inner scopes can *shadow* outer names.

- **My words:**
- **Level:** L?

---

## 7. Hoisting basics

**Analogy:** Hoisting is the engine lifting declarations to the top of their
scope before running the code. `var` gets lifted but is empty; `let`/`const`
get lifted but are "locked" until initialized.

```js
console.log(a); // undefined  (var lifted, value not yet)
var a = 1;

console.log(b); // ❌ ReferenceError — temporal dead zone
let b = 2;

console.log(fn()); // works — declaration fully hoisted
function fn() { return "hi"; }
```

**Gotcha:** `let`/`const` live in the **temporal dead zone (TDZ)** from the top
of the block until their declaration line. Accessing them earlier throws.

- **My words:**
- **Level:** L?

---

## 8. Default parameters

**Analogy:** A default is a backup ingredient if the customer doesn't order one.

```js
function greet(name = "friend") {
  return `Hello, ${name}!`;
}
greet();        // "Hello, friend!"
greet("Jai");   // "Hello, Jai!"
greet(undefined);// "Hello, friend!" — undefined triggers the default
greet(null);    // "Hello, null!" — null does NOT trigger it
```

**Gotcha:** Defaults apply only for `undefined`, not `null` or `0`.

- **My words:**
- **Level:** L?

---

## 9. Callback functions

**Analogy:** A callback is "call me back when you're done." You hand a function
to another function and it decides when to run it.

```js
function processUser(name, onDone) {
  const user = { name, active: true };
  onDone(user); // we call the callback
}

processUser("Jai", (user) => console.log("done:", user));

// Built-in callbacks:
[1, 2, 3].forEach((n) => console.log(n));
```

**Gotcha:** Passing a function vs passing its result is different:
`onDone(user)` passes the value to call; `onDone` without `()` passes the
function itself. Async callbacks (`setTimeout`, `fetch`) come on Day 7.

- **My words:**
- **Level:** L?

---

## Non-guessable checks (answer first, then open)

**Check 1 — predict.**
```js
console.log(fn());
function fn() { return "declared"; }

console.log(exp());
var exp = function () { return "expressed"; };
```
<details><summary>Answer</summary>

`"declared"` then a **TypeError** (`exp` is hoisted as `undefined`, and
`undefined()` throws). Function declarations are fully hoisted; expressions
only hoist the variable.
</details>

**Check 2 — find the bug.** This is meant to return the total, but callers get
`undefined`:
```js
function total(items) {
  let sum = 0;
  items.forEach((n) => { sum += n; });
  console.log(sum);
}
```
<details><summary>Answer</summary>

It logs but doesn't `return sum;`. Add `return sum;` (and remove/keep the log as
you like). `console.log` does not return a usable value.
</details>

**Check 3 — scope.** What logs, and why?
```js
var x = 1;
function outer() {
  console.log(x);
  var x = 2;
}
outer();
```
<details><summary>Answer</summary>

`undefined`. Inside `outer`, `var x` is hoisted to the top of the function, so the
inner `x` shadows the global and is `undefined` at the log. This is a classic
hoisting trap.
</details>

**Check 4 — default params.** Predict both lines:
```js
const greet = (name = "friend") => `Hi ${name}`;
console.log(greet(null));
console.log(greet(undefined));
```
<details><summary>Answer</summary>

`"Hi null"` (null does not trigger default) and `"Hi friend"` (undefined does).
</details>

---

## Practice (do in `day2.js`)

1. `isEven(n)` — arrow function, returns boolean.
2. `maxOfThree(a, b, c)` — return the largest without `Math.max`.
3. `repeat(str, times = 1)` — default parameter; returns the string repeated.
4. `applyTwice(value, fn)` — call `fn` on `value`, then on the result, return it.
5. `makeCounter()` — returns a function that increments an internal count. (This
   secretly uses a **closure** — we name it on Day 5. Get it working now.)
6. **LeetCode-style — FizzBuzz as a function** returning an array of strings for
   `n` terms (you did the logic on Day 1; now wrap it in a clean function).
7. **LeetCode-style — Length of Last Word (start simple):** given
   `s = "Hello World"`, return `5`. Loop from the end; ignore trailing spaces.

## Interview scenario

A teammate writes `button.addEventListener("click", onClick())` and the handler
fires immediately on load and never on click. Explain the two bugs (extra `()`
calls it now; and what the listener receives as a result) and fix it.

## Learning log (append below)

<!-- Dated session entries. Per concept: explanation in own words, tiny example,
gotcha, exercise done, Level: Lx — evidence. Then update MEMORY.md. -->

## Open questions / to revisit
-
