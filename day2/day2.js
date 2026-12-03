// Day 2 — Functions
// Run me with:  node day2/day2.js
// Read the example, then solve the EXERCISE before checking the SOLUTION.

// ---------------------------------------------------------------------------
// 1. Declarations vs expressions + hoisting
// ---------------------------------------------------------------------------
console.log("1) call before declaration:", sayHi()); // hoisted, works
function sayHi() {
  return "hi from declaration";
}

const greetExpr = function () {
  return "hi from expression";
};
console.log("1) expression:", greetExpr());

// ---------------------------------------------------------------------------
// 2. Parameters vs arguments, return vs console.log
// ---------------------------------------------------------------------------
function add(a, b) {
  return a + b; // returns a value
}
function addButLog(a, b) {
  console.log(a + b); // prints only -> returns undefined
}
console.log("2) add:", add(2, 3), "| addButLog:", addButLog(2, 3));

// ---------------------------------------------------------------------------
// 3. Arrow functions (implicit vs explicit return)
// ---------------------------------------------------------------------------
const square = (n) => n * n; // implicit
const cube = (n) => {
  return n * n * n; // explicit
};
console.log("3) square/cube:", square(4), cube(3));

// ---------------------------------------------------------------------------
// 4. Anonymous functions as callbacks
// ---------------------------------------------------------------------------
const nums = [1, 2, 3];
console.log(
  "4) anonymous callbacks:",
  nums.map(function (n) {
    return n * 2;
  })
);

// ---------------------------------------------------------------------------
// 5. Scope: block vs function
// ---------------------------------------------------------------------------
{
  const blockOnly = "block";
  var leaks = "function";
  console.log("5) inside block:", blockOnly);
}
// console.log(blockOnly); // ❌ ReferenceError (block-scoped)
console.log("5) var leaks out of block:", leaks);

// ---------------------------------------------------------------------------
// 6. Default parameters
// ---------------------------------------------------------------------------
const greet = (name = "friend") => `Hello, ${name}!`;
console.log("6) defaults:", greet(), "|", greet("Jai"), "|", greet(null));

// ---------------------------------------------------------------------------
// 7. Callback functions
// ---------------------------------------------------------------------------
function processUser(name, onDone) {
  const user = { name, active: true };
  onDone(user); // we decide WHEN to call the callback
}
processUser("Jai", (u) => console.log("7) callback got:", u));

// ===========================================================================
// EXERCISES — solve before opening the SOLUTION block.
// ===========================================================================

// EXERCISE 8: isEven (arrow function, returns boolean)
const isEven = (n) => {
  // TODO
};

console.log("8) isEven:", isEven(4), isEven(7));
/*
SOLUTION:
const isEven = (n) => n % 2 === 0;
*/

// EXERCISE 9: maxOfThree without Math.max
function maxOfThree(a, b, c) {
  // TODO
}

console.log("9) maxOfThree:", maxOfThree(3, 9, 5));
/*
SOLUTION:
function maxOfThree(a, b, c) {
  if (a >= b && a >= c) return a;
  if (b >= a && b >= c) return b;
  return c;
}
*/

// EXERCISE 10: repeat(str, times = 1) using a default parameter
function repeat(str, times = 1) {
  // TODO
}

console.log("10) repeat:", repeat("ab", 3), "|", repeat("x"));
/*
SOLUTION:
function repeat(str, times = 1) {
  let out = "";
  for (let i = 0; i < times; i++) out += str;
  return out;
}
*/

// EXERCISE 11: applyTwice(value, fn) -> fn(fn(value))
function applyTwice(value, fn) {
  // TODO
}

console.log("11) applyTwice:", applyTwice(2, (n) => n * 3)); // 18
/*
SOLUTION:
function applyTwice(value, fn) {
  return fn(fn(value));
}
*/

// EXERCISE 12: makeCounter() returns a function that increments a private count
function makeCounter() {
  // TODO (this will use a closure — a variable that survives after return)
}

try {
  const counter = makeCounter();
  console.log("12) counter:", counter(), counter(), counter()); // 1 2 3
} catch (err) {
  console.log("12) not solved yet:", err.message);
}
/*
SOLUTION:
function makeCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
*/

// EXERCISE 13: fizzBuzzArray(n) -> array of strings/numbers for 1..n
function fizzBuzzArray(n) {
  // TODO
}

console.log("13) fizzBuzzArray:", fizzBuzzArray(5));
/*
SOLUTION:
function fizzBuzzArray(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push("FizzBuzz");
    else if (i % 3 === 0) out.push("Fizz");
    else if (i % 5 === 0) out.push("Buzz");
    else out.push(i);
  }
  return out;
}
*/

// EXERCISE 14: lengthOfLastWord(s) -> length of the last word, ignoring trailing spaces
// "Hello World" -> 5 ; "   fly me   to   the moon  " -> 4
function lengthOfLastWord(s) {
  // TODO
}

console.log("14) lengthOfLastWord:", lengthOfLastWord("Hello World"), lengthOfLastWord("   fly me   to   the moon  "));
/*
SOLUTION:
function lengthOfLastWord(s) {
  const words = s.trim().split(" ");
  // split on single space can leave empty strings if multiple spaces:
  const last = words.filter(Boolean).pop() || "";
  return last.length;
}
*/
