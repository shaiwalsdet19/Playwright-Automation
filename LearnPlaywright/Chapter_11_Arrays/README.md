# Chapter 11 — Arrays

Arrays are JavaScript's ordered, indexed collections — they can hold any mix of types (numbers, strings, booleans, objects, even other arrays). This chapter covers creating arrays, accessing/modifying elements, adding/removing items, searching, iterating, and transforming with `map` / `filter` / `reduce`.

## Files

| File | Topic | What it shows |
|------|-------|---------------|
| `83_Arrays.js` | Array intro | Syntax, zero-based indexing, `.length`, mixed types |
| `84_Array.js` | Creating arrays | `[]` literal, `new Array()` pitfall, `Array.of()`, `Array.from()` |
| `85_Access_Arrrays.js` | Access & modify | Bracket notation, `.at()` with negative indices, assignment |
| `86_Arrays_Adding_Remove.js` | Ends | `push()` / `pop()` (end), `unshift()` / `shift()` (beginning) |
| `87_Arrays_Adding_Remove_2.js` | Anywhere | `splice(start, deleteCount, ...items)` — add, replace, remove |
| `88_Real_Example.js` | Real-world | Browser list manipulation with `pop`, `shift`, `unshift`, `splice`, `push`, `for` loop |
| `89_Searching.js` | Searching | `indexOf`, `lastIndexOf`, `includes`, `find`, `findIndex`, `findLast`, `findLastIndex` |
| `90_Iterate.js` | Iterating | `for` loop, `for...in`, `forEach`, `for...of`, `.entries()` |
| `91_Transform_Arrays.js` | Transform | `map`, `filter`, `reduce`, `flat` |
| `92_Arrays.js` | — | Empty (placeholder) |
| `93_Arrays_Slicing.js` | — | Empty (placeholder for `.slice()`) |
| `94_Concat_Arrays.js` | — | Empty (placeholder for `.concat()`) |
| `95_Arrays_Checking.js` | — | Empty (placeholder for `Array.isArray()`) |

## Concepts covered

- **Creating arrays** — literal (`[]`), constructor (`new Array()`), `Array.of()`, `Array.from()`.
- **Accessing elements** — bracket notation (`arr[0]`), `.at(-1)` for last element.
- **Modifying** — direct assignment (`arr[1] = "new"`).
- **Adding / removing** — `push` / `pop` (end), `unshift` / `shift` (beginning), `splice` (anywhere).
- **Searching** — `indexOf`, `lastIndexOf`, `includes`, `find`, `findIndex`, `findLast`, `findLastIndex`.
- **Iterating** — `for`, `for...in` (indexes), `for...of` (values), `forEach`, `.entries()`.
- **Transforming** — `map` (transform each), `filter` (keep matches), `reduce` (accumulate), `flat` (flatten nested).

---

### 83_Arrays.js

Arrays store multiple values in a single variable using `[]`. Values are accessed by numeric index starting at 0.

```js
let fruits_fresh = ["apple", "banana", "cherry"];
console.log(fruits_fresh[0]); // apple
console.log(fruits_fresh[1]); // banana

let mixed = [1, "hello", true, null]; // any type
console.log(mixed.length); // 4
```

Accessing an out-of-range index returns `undefined`.

---

### 84_Array.js

Four ways to create arrays — and the `new Array(n)` pitfall.

```js
let browsers = ["Chrome", "Firefox", "Safari"];       // literal (preferred)
let browsers2 = new Array("Chrome", "Firefox", "Safari"); // constructor

let scores = new Array(3);     // ⚠️ creates array of length 3 → [empty × 3]
let scores2 = new Array(1, 2, 3);  // creates [1, 2, 3]

let test = Array.of(10, 20, 30);           // [10, 20, 30]
let chars = Array.from("hello");           // ["h", "e", "l", "l", "o"]
```

**Pitfall:** `new Array(3)` creates an array with 3 empty slots, not `[3]`.

---

### 85_Access_Arrrays.js

Access by index or with `.at()` for negative-index support. Elements can be reassigned.

```js
let fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]);        // apple
console.log(fruits.at(-1));    // cherry (last element)
console.log(fruits.at(-2));    // banana

fruits[1] = "blueberry";
console.log(fruits);           // ["apple", "blueberry", "cherry"]
```

---

### 86_Arrays_Adding_Remove.js

Add/remove from the **end** (`push` / `pop`) or the **beginning** (`unshift` / `shift`).

```js
let arr = [1, 2, 3];
arr.push(4);            // [1, 2, 3, 4]
arr.pop();              // [1, 2, 3]
arr.unshift(0);         // [0, 1, 2, 3]
arr.shift();            // [1, 2, 3]
```

---

### 87_Arrays_Adding_Remove_2.js

`splice()` adds, replaces, or removes elements at **any** position.

```js
let arr = [1, 2, 3, 4, 5, 6];
arr.splice(2, 1, 9);        // at index 2: remove 1, add 9
console.log(arr);           // [1, 2, 9, 4, 5, 6]

arr.splice(1, 2, 10, 20);   // at index 1: remove 2, add 10, 20
console.log(arr);           // [1, 10, 20, 4, 5, 6]
```

| Call | Effect |
|------|--------|
| `splice(i, 0, x)` | **Add** `x` at index `i` |
| `splice(i, 1, x)` | **Replace** element at `i` with `x` |
| `splice(i, 1)` | **Remove** element at `i` |

---

### 88_Real_Example.js

Manipulates a browser list through real-world operations.

```js
let browser = ['chrome', 'firefox', 'safari', 'opera', 'edge'];

browser.pop();                  // remove 'edge'
browser.shift();                // remove 'chrome'
browser.unshift('chrome');      // add 'chrome' back at front
browser.splice(3, 1);           // remove 'opera'
browser.push('opera');          // add 'opera' at end

for (let i = 0; i < browser.length; i++) {
    if (browser[i] === "opera") {
        console.log("Opera is removed from the selenium!");
    }
}
```

---

### 89_Searching.js

Multiple ways to search arrays.

```js
let results = ["pass", "fail", "pass", "error", "fail"];

results.indexOf("fail");            // 1  (first occurrence)
results.lastIndexOf("fail");        // 4  (last occurrence)
results.includes("error");          // true

let nums = [10, 25, 30, 45];
nums.find(x => x > 20);            // 25  (first match)
nums.findIndex(n => n > 20);       // 1   (index of first match)
nums.findLast(n => n > 20);        // 45  (last match)
nums.findLastIndex(n => n > 20);   // 3   (index of last match)
```

---

### 90_Iterate.js

Four iteration styles plus `.entries()`.

```js
let tests = ["login", "checkout", "search"];

// Classic for loop
for (let i = 0; i < tests.length; i++) { /* value */ }

// for...in — gives indices
for (let i in tests) { /* i is index */ }

// forEach — callback with value and optional index
tests.forEach((i) => { /* i is value */ });
tests.forEach((i, index) => { /* both */ });

// for...of — gives values directly
for (let test of tests) { /* test is value */ }

// entries() — index-value pairs
for (let [i, test] of tests.entries()) { /* i, test */ }
```

---

### 91_Transform_Arrays.js

`map`, `filter`, `reduce`, and `flat` — the functional trifecta plus flattening.

```js
let scores = [45, 82, 91, 60, 73];

// map — transform every element
let grades = scores.map(s => s > 70 ? "Pass" : "Fail");
// ["Fail", "Pass", "Pass", "Fail", "Pass"]

// filter — keep elements that pass a test
let passing = scores.filter(s => s > 70);
// [82, 91, 73]

// reduce — accumulate to a single value
let total = scores.reduce((a, b) => a + b, 0);
// 351

// flat — flatten nested arrays one level
let nested = [[1, 2], [3, 4], [5]];
nested.flat();  // [1, 2, 3, 4, 5]
```

---

## Empty files (placeholders)

The following files exist but are empty — content planned for future lessons:

| File | Expected topic |
|------|----------------|
| `92_Arrays.js` | General array notes |
| `93_Arrays_Slicing.js` | `.slice()` — extracting subarrays |
| `94_Concat_Arrays.js` | `.concat()` — merging arrays |
| `95_Arrays_Checking.js` | `Array.isArray()` — type checking |

## How to run

```bash
node "LearnPlaywright/Chapter_11_Arrays/83_Arrays.js"
node "LearnPlaywright/Chapter_11_Arrays/84_Array.js"
node "LearnPlaywright/Chapter_11_Arrays/89_Searching.js"
node "LearnPlaywright/Chapter_11_Arrays/90_Iterate.js"
node "LearnPlaywright/Chapter_11_Arrays/91_Transform_Arrays.js"
```

## Takeaway

Arrays are the backbone of data handling in JavaScript. Master creation, mutation (`push`/`pop`/`splice`), searching (`find`/`includes`), and transformation (`map`/`filter`/`reduce`) — you'll use all of them daily as an SDET writing Playwright tests.
