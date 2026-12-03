# Day 2 — Functions

> **Agents/models:** read `MEMORY.md` first, teach with `AGENTS.md` +
> `learning-methodology`, append notes under **Learning log** (do not delete the
> concept sections), then update `MEMORY.md`.
>
> Study notes. Practice code lives in `day2.js` (run: `node day2/day2.js`).
> Levels: **L1** = understood · **L2** = practiced · **L3** = independent.

---

## What is a function?

A **function is a reusable block of code** that performs a particular task.

```js
function add(a, b) {
  return a + b;
}

console.log(add(10, 20)); // 30
```

- `function` — tells JavaScript we are defining a function.
- `add` — the function name.
- `a`, `b` — parameters.
- `return` — sends the result back.
- `add(10, 20)` — calls the function.

## Concepts to learn

- [ ] Function declarations
- [ ] Function expressions
- [ ] Parameters vs arguments
- [ ] `return` vs `console.log`
- [ ] Arrow functions
- [ ] Anonymous functions
- [ ] Scope: global, function, block
- [ ] Hoisting basics
- [ ] Default parameters
- [ ] Callback functions
- [ ] IIFE (understand the basics)
- [ ] Generator functions (later)
- [ ] Async functions (later)

---

## 1. Function declaration

A named function defined with the `function` keyword.

**Syntax**

```js
function functionName(parameters) {
  // code
}
```

**Example**

```js
function greet(name) {
  console.log("Hello " + name);
}

greet("Jai"); // Hello Jai
```

**How it works**

1. JavaScript encounters the declaration.
2. It creates the function.
3. The function is available to be called.
4. `greet("Jai")` passes `"Jai"` into the `name` parameter.
5. The function runs its code.

**Hoisting:** a declaration can be called before its position in the code.

```js
greet(); // Hello

function greet() {
  console.log("Hello");
}
```

**When to use it:** when you need a named, reusable function.

- **My words:**
- **Level:** L?

---

## 2. Function expression

A function created as part of an expression and assigned or passed somewhere.

**Syntax**

```js
const functionName = function () {
  // code
};
```

**Example**

```js
const greet = function () {
  console.log("Hello");
};

greet(); // Hello
```

**How it works**

- `function () { ... }` creates a function.
- The function is assigned to the variable `greet`.
- `greet` holds a reference to that function.
- `greet()` calls it.

**Declaration vs expression:** an expression is not available before its
assignment.

```js
greet(); // ❌ ReferenceError (const/let: temporal dead zone)

const greet = function () {
  console.log("Hello");
};
```

With `var`, the variable exists but is `undefined` first, so calling it throws
`TypeError: greet is not a function`.

**When to use it:** when you want to store a function in a variable, pass it
around, or use it as a value.

### Named and anonymous function expressions

```js
// anonymous
const greet = function () {
  console.log("Hello");
};

// named (the function's own name is sayHello; greet is the variable)
const greet2 = function sayHello() {
  console.log("Hello");
};
```

- **My words:**
- **Level:** L?

---

## 3. Arrow function

Another syntax for creating functions, introduced in ES6 (2015).

**Syntax**

```js
const functionName = (parameters) => {
  // code
};
```

**Example**

```js
const add = (a, b) => {
  return a + b;
};

console.log(add(10, 20)); // 30
```

Function expression vs arrow function:

```js
const add1 = function (a, b) { return a + b; }; // expression
const add2 = (a, b) => { return a + b; };      // arrow
```

Differences: the `function` keyword is removed and `=>` is introduced.

### Implicit return

If the body is a **single expression**, drop the braces and `return`. JavaScript
returns the result automatically.

```js
const add = (a, b) => a + b;
// equivalent to:
const addLong = (a, b) => {
  return a + b;
};
```

If you use braces, you **must** write `return`; otherwise the function returns
`undefined`.

```js
const broken = (a, b) => { a + b; }; // returns undefined
```

### Special syntax rules

```js
const square = (number) => number * number; // one parameter: parens optional
const groet = () => "Hello";                // no parameters
const multiply = (a, b) => a * b;           // multiple parameters
```

### Important difference: `this`

Arrow functions do **not** have their own `this`; they inherit it from the
surrounding scope. Normal functions can have their own `this` depending on how
they are called. (Studied properly later.)

**When to use it:**

- Array methods such as `.map()`, `.filter()`, `.find()`.
- Callbacks.
- Short functions.
- When you want to preserve the surrounding `this`.

- **My words:**
- **Level:** L?

---

## 4. IIFE — Immediately Invoked Function Expression

A function expression that executes immediately after it is created.

**Syntax**

```js
(function () {
  // code
})();
```

**Example**

```js
(function () {
  console.log("Executed immediately");
})();
```

**How it works**

1. `(function () { ... })` creates a function expression.
2. The final `()` immediately invokes it.

You do not need a variable or a separate call.

**IIFE with parameters**

```js
(function (name) {
  console.log("Hello " + name);
})("Jai"); // Hello Jai
```

**Why use it:** historically, IIFEs created private scopes and avoided polluting
the global scope. Modern JavaScript has block scope and modules, so they are less
necessary for that today.

- **My words:**
- **Level:** L?

---

## 5. Generator function (later)

A special function that can **pause** execution and continue later. It uses
`function*` and the `yield` keyword.

**Syntax**

```js
function* functionName() {
  yield value;
}
```

**Example**

```js
function* numbers() {
  yield 10;
  yield 20;
  yield 30;
}

const result = numbers();

console.log(result.next()); // { value: 10, done: false }
console.log(result.next()); // { value: 20, done: false }
console.log(result.next()); // { value: 30, done: false }
console.log(result.next()); // { value: undefined, done: true }
```

**How it works**

1. Calling `numbers()` creates a generator object.
2. The function does not run all its code immediately.
3. `.next()` starts or resumes execution.
4. `yield` pauses the function and returns a value.
5. The next `.next()` continues from where it paused.
6. When finished, `done` becomes `true`.

**When to use it:** when you need to produce values one at a time instead of all
at once.

- **My words:**
- **Level:** L?

---

## 6. Async function (later)

Used for asynchronous work such as fetching data from an API. It uses the
`async` keyword.

**Syntax**

```js
async function functionName() {
  // asynchronous code
}
```

**Example**

```js
async function getData() {
  return "Hello";
}

getData().then((result) => {
  console.log(result); // Hello
});
```

**An async function always returns a Promise.** Even a normal string is wrapped
in a fulfilled Promise.

**Async with `await`**

```js
async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  console.log(users);
}

getUsers();
```

**How it works**

1. `async` makes the function return a Promise.
2. `fetch()` starts an HTTP request.
3. `await` waits for the Promise to settle before continuing inside the function.
4. The response is converted to JSON.
5. The data is printed.

**When to use it:** API calls, database operations, reading files, and any
Promise-based work.

- **My words:**
- **Level:** L?

---

## Comparison of all six

| Function form        | Main purpose                       | Special syntax         |
| -------------------- | ---------------------------------- | ---------------------- |
| Function declaration | Define a reusable named function   | `function`             |
| Function expression  | Store or use a function as a value | `const x = function()` |
| Arrow function       | Concise function syntax            | `=>`                   |
| IIFE                 | Execute immediately                | `()()`                 |
| Generator            | Pause and resume execution         | `function*`, `yield`   |
| Async                | Handle asynchronous operations     | `async`, `await`       |

## Don't confuse these classifications

These are not all mutually exclusive categories. For example:

```js
const greet = () => {
  console.log("Hello");
};
```

This is simultaneously:

- an arrow function,
- a function expression,
- an anonymous function (no explicitly written function name).

Also, **callback** describes how a function is used, not how it is declared.

---

## Parameters vs arguments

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

## `return` vs `console.log`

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

## Scope: global, function, block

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

## Hoisting basics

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
of the block until their declaration line. Function declarations are fully
hoisted; function expressions only hoist their variable.

- **My words:**
- **Level:** L?

---

## Default parameters

**Analogy:** A default is a backup ingredient if the customer doesn't order one.

```js
function greet(name = "friend") {
  return `Hello, ${name}!`;
}
greet();         // "Hello, friend!"
greet("Jai");    // "Hello, Jai!"
greet(undefined);// "Hello, friend!" — undefined triggers the default
greet(null);     // "Hello, null!" — null does NOT trigger it
```

**Gotcha:** Defaults apply only for `undefined`, not `null` or `0`.

- **My words:**
- **Level:** L?

---

## Callback functions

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

## Learning priority (right now)

| Form                 | Priority        |
| -------------------- | --------------- |
| Function declaration | Learn now       |
| Function expression  | Learn now       |
| Arrow function       | Learn now       |
| IIFE                 | Understand basics |
| Generator function   | Later           |
| Async function       | Later           |

## Quick recognition check (diagnostic only — not mastery evidence)

1. Which function can be called before its declaration?
   - [ ] Function declaration
   - [ ] Function expression
   - [ ] Arrow function

2. Which function uses the `=>` symbol?
   - [ ] IIFE
   - [ ] Arrow function
   - [ ] Generator function

3. Which function pauses execution using `yield`?
   - [ ] Async function
   - [ ] Function expression
   - [ ] Generator function

4. Which function always returns a Promise?
   - [ ] Async function
   - [ ] Normal function declaration
   - [ ] IIFE

<details><summary>Answers</summary>

1. Function declaration · 2. Arrow function · 3. Generator function · 4. Async function.

</details>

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
