// Day 1 — JavaScript Basics
// Run me with:  node day1/day1.js
// Work top-to-bottom: read the example, then do the EXERCISE before peeking at
// the SOLUTION comment. Uncomment / edit freely.

// ---------------------------------------------------------------------------
// 1. Variables
// ---------------------------------------------------------------------------
let score = 10;
score += 5; // reassignment is fine with let

const player = { name: "Jai", level: 1 };
player.level = 2; // OK: mutation of an object held by const
// player = {};    // ❌ would throw: cannot reassign a const binding

console.log("1) score:", score, "| player:", player);

// ---------------------------------------------------------------------------
// 2. Primitive types & typeof
// ---------------------------------------------------------------------------
console.log("2) typeof checks:", {
  string: typeof "hi",
  number: typeof 42,
  boolean: typeof true,
  undefined: typeof undefined,
  null: typeof null, // "object" — historic bug
  array: typeof [], // "object" — arrays are objects
  func: typeof function () {},
});

// ---------------------------------------------------------------------------
// 3. Operators & coercion
// ---------------------------------------------------------------------------
console.log("3) operators:", {
  precedence: 2 + 3 * 4, // 14
  plusString: "5" + 1, // "51"
  minusString: "5" - 1, // 4
  andShortCircuit: true && "yes", // "yes"
  orDefault: 0 || "fallback", // "fallback"
  nullishDefault: 0 ?? "fallback", // 0
});

// ---------------------------------------------------------------------------
// 4. Truthy / falsy
// ---------------------------------------------------------------------------
const falsy = [false, 0, -0, 0n, "", null, undefined, NaN];
console.log("4) all falsy:", falsy.map((v) => Boolean(v)));
console.log("4) [] is truthy:", Boolean([]), "| '0' is truthy:", Boolean("0"));

// ---------------------------------------------------------------------------
// 5. Conditionals, ternary, switch
// ---------------------------------------------------------------------------
function grade(score) {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else if (score >= 60) return "D";
  return "F";
}

function gradeTernary(score) {
  return score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
}

function gradeSwitch(score) {
  switch (Math.floor(score / 10)) {
    case 10:
    case 9:
      return "A";
    case 8:
      return "B";
    case 7:
      return "C";
    default:
      return "F";
  }
}

console.log("5) grades:", grade(85), gradeTernary(85), gradeSwitch(85));

// ===========================================================================
// EXERCISES — write your code below each TODO, then run the file.
// ===========================================================================

// EXERCISE 6: FizzBuzz 1..20
// - multiples of 3 -> "Fizz", of 5 -> "Buzz", of both -> "FizzBuzz", else number.
function fizzBuzz(limit = 20) {
  // TODO: your code here
}

console.log("6) fizzBuzz:", fizzBuzz(15));
/*
SOLUTION (try first, then compare):
function fizzBuzz(limit = 20) {
  const out = [];
  for (let i = 1; i <= limit; i++) {
    if (i % 15 === 0) out.push("FizzBuzz");
    else if (i % 3 === 0) out.push("Fizz");
    else if (i % 5 === 0) out.push("Buzz");
    else out.push(i);
  }
  return out;
}
*/

// EXERCISE 7: describe(value)
// - null -> "null", arrays -> "array", otherwise typeof value.
function describe(value) {
  // TODO
}

console.log("7) describe:", describe(null), describe([1, 2]), describe(42));
/*
SOLUTION:
function describe(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}
*/

// EXERCISE 8: Two Sum (easy version, nested loops)
// Return the indexes [i, j] of the two numbers that add up to target.
// nums = [2, 7, 11, 15], target = 9  ->  [0, 1]
function twoSum(nums, target) {
  // TODO
}

console.log("8) twoSum:", twoSum([2, 7, 11, 15], 9));
/*
SOLUTION:
function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return [];
}
*/

// EXERCISE 9: withDefault — only replace null/undefined, keep 0 and "".
function withDefault(value, fallback) {
  // TODO
}

console.log("9) withDefault:", withDefault(0, 10), withDefault(null, 10), withDefault("", "n/a"));
/*
SOLUTION:
function withDefault(value, fallback) {
  return value ?? fallback;
}
*/

// EXERCISE 10 (interview style): isAdult(age)
// Return true if age >= 18, but reject invalid input (negative or non-number).
function isAdult(age) {
  // TODO
}

console.log("10) isAdult:", isAdult(20), isAdult(17), isAdult(-1), isAdult("20"));
/*
SOLUTION:
function isAdult(age) {
  if (typeof age !== "number" || Number.isNaN(age) || age < 0) return false;
  return age >= 18;
}
*/
