// Day 3 — Arrays and Callbacks (Examples)

// 1. push() & pop() — mutating (end of array)
const tasks = ["email", "code", "test"];
tasks.push("deploy");
console.log("after push:", tasks); // ["email", "code", "test", "deploy"]
const removedTask = tasks.pop();
console.log("popped:", removedTask, "tasks:", tasks);

// 2. shift() & unshift() — mutating (front of array)
const queue = ["a", "b", "c"];
queue.unshift("first");
console.log("after unshift:", queue); // ["first", "a", "b", "c"]
const firstItem = queue.shift();
console.log("shifted:", firstItem, "queue:", queue);

// 3. slice() — non-mutating copy
const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const midWeek = days.slice(1, 4);
console.log("slice:", midWeek, "original days:", days);

// 4. splice() — mutating remove/insert
const letters = ["a", "b", "c", "d"];
const cut = letters.splice(1, 2);
console.log("splice removed:", cut, "letters:", letters);

// 5. includes() — non-mutating (true/false)
const roles = ["viewer", "editor", "admin"];
console.log("has admin:", roles.includes("admin")); // true
console.log("has guest:", roles.includes("guest")); // false

// 6. forEach() — runs action, returns undefined
const nums = [10, 20, 30];
nums.forEach((n) => console.log("forEach x2:", n * 2));

// 7. map() — non-mutating, returns new array
const prices = [100, 250, 40];
const withTax = prices.map((price) => price + price / 10);
console.log("map withTax:", withTax, "original:", prices);

// 8. filter() — non-mutating, returns matching elements
const cheap = prices.filter((p) => p < 200);
console.log("filter cheap:", cheap);

// 9. find() & findIndex() — non-mutating, first match
const firstCheap = prices.find((p) => p < 200);
const firstCheapIndex = prices.findIndex((p) => p < 200);
console.log("find:", firstCheap, "findIndex:", firstCheapIndex);

// 10. some() & every() — non-mutating (true/false)
const scores = [50, 60, 70, 80];
console.log("some >= 80:", scores.some((n) => n >= 80));   // true
console.log("every >= 60:", scores.every((n) => n >= 60)); // false

// 11. reduce() — non-mutating, combines into one value
const cart = [15, 25, 10];
const totalCost = cart.reduce((total, price) => total + price, 0);
console.log("reduce totalCost:", totalCost); // 50

// 12. sort() — mutating (use .slice().sort() to keep original)
const unsorted = [250, 40, 100];
const sorted = unsorted.slice().sort((a, b) => a - b);
console.log("sorted:", sorted, "original:", unsorted);

// 13. Method chaining — filter().reduce()
const orders = [25, 120, 80, 200, 45];
const bigTotal = orders
  .filter((n) => n >= 100)
  .reduce((total, n) => total + n, 0);
console.log("chained bigTotal:", bigTotal); // 320
