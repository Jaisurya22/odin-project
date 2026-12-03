# JS Rules — Living Reference

> One place to review every JavaScript rule we learn. It is updated **in
> parallel** with lessons, so it always matches what was actually taught and
> verified. Format: **Rule → Example → Gotcha**. Still-shaky items are marked ⚠️.

- **Last updated:** 2026-12-03
- **Covered so far:** variables, hoisting, TDZ, functions, params/args,
  `return` vs `console.log`, scope, default parameters, callbacks.
- **Next up:** `.map()`, then `.filter()`, `.find()`.

---

## 1. Variables: `const`, `let`, `var`

- `const` → cannot be reassigned. Use by default.
- `let` → can be reassigned.
- `var` → old style, function-scoped. Avoid.

```js
const name = "Jai"; // cannot reassign
let age = 20;
age = 21; // ok
```

⚠️ `const` stops reassignment, not mutation:

```js
const arr = [];
arr.push(1); // ok — the array itself is changed, not reassigned
```

## 2. Hoisting — prepare first, run second

Before any line runs, JS registers declarations in the scope.

| Declaration | What Step 1 stores | Usable before its line? |
| --- | --- | --- |
| `function f() {}` | the whole function | ✅ yes |
| `var x` | `x = undefined` | ✅ yes (`undefined`) |
| `let` / `const x` | name, but locked (TDZ) | ❌ no (`ReferenceError`) |

```js
console.log(a); // undefined
var a = 5;

sayHi(); // "hi"
function sayHi() {
  console.log("hi");
}
```

Gotcha: hoisting does **not** move assignments up. Only the declaration is
prepared early; the `= value` stays on its line.

## 3. TDZ — Temporal Dead Zone

A `let`/`const` cannot be read before its declaration line → `ReferenceError`.

```js
console.log(x); // ReferenceError: Cannot access 'x' before initialization
let x = 10;

let y = 10; // TDZ ends here
console.log(y); // 10
```

Rule: **use `let`/`const` only after its line.**

## 4. Function forms

- **Declaration:** `function f() {}` — fully hoisted.
- **Expression:** `const f = function () {}` — value exists only at the `=` line.
- **Arrow, short:** `const f = (n) => n * 2` — implicit return.
- **Arrow, block:** `const f = (n) => { return n * 2; }` — needs `return`.
- **IIFE:** `(function () { ... })()` — runs immediately.
- **Generator `function*` / async `async`** — later topics.

```js
const double = (n) => n * 2;            // implicit return
const double2 = (n) => { return n * 2; }; // block → needs return
```

Gotcha: `double` is the function; `double()` calls it.

## 5. Parameters vs arguments

- **Parameters** = names in the definition.
- **Arguments** = values passed in the call.

```js
function add(a, b) { // a, b = parameters
  return a + b;
}
add(2, 3); // 2, 3 = arguments → 5
```

## 6. `return` vs `console.log`

- `return` sends a value back to the caller.
- `console.log` only prints; the function still returns `undefined`.

```js
function a() { return 5; }        // a() === 5
function b() { console.log(5); }  // b() === undefined
```

Gotcha: `return` stops the function immediately.

## 7. Scope

- `let`/`const` are block-scoped; `var` is function-scoped.
- Inner scope can shadow the outer name.

```js
let x = 1;

function f() {
  let x = 2; // shadows outer x
  console.log(x); // 2
}

f();
console.log(x); // 1
```

## 8. Default parameters

Used when an argument is missing (or `undefined`).

```js
function greet(name = "friend") {
  return "Hi " + name;
}

greet();      // "Hi friend"
greet("Jai"); // "Hi Jai"
```

## 9. Functions as values (callbacks)

A function can be passed like any value. The parameter holding it can be called.

```js
function applyTwice(value, fn) {
  const first = fn(value);
  return fn(first);
}

applyTwice(2, (n) => n * 3); // 18
```

- `fn` = the function itself (pass it).
- `fn(value)` = call it now with `value`.

Gotcha:

```js
applyTwice(2, double);   // ✅ passes the function
applyTwice(2, double()); // ❌ calls it too early → NaN
```

## 10. Array `.map()` — in progress

- `.map(fn)` returns a new array with one result per element.
- `fn` receives each element.

```js
const nums = [1, 2, 3];
nums.map((n) => n * 2); // [2, 4, 6]
```

⚠️ Not yet verified independently — practice pending in `day3/day3.js`.
