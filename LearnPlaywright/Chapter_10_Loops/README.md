# Chapter 10 — Loops

Loops let you repeat a block of code — a fixed number of times (`for`), while a condition holds (`while`), at least once then while a condition holds (`do...while`), or once per element (`for...of`, `for...in`, `forEach`). This chapter covers all the major loop flavours JavaScript offers, with interview-style questions and real-world retry patterns.

## Files

| File | Topic | What it shows |
|------|-------|---------------|
| `71_For_loop.js` | `for` loop intro | Why loops exist: repeating code without copying & pasting |
| `72_For_loop.js` | `for` + user input | Multiplication table with `prompt()` and Node `readline` |
| `73_For_Loop2.js` | `for` patterns | Counting, `string.repeat()`, right-angle triangle, `Number.isInteger()` / `isNaN()` |
| `74_IQ.js` | IQ — `for` loop | A loop that never runs, infinite loop (commented), conditional gift logic |
| `75_For_Of_In_Each.js` | Placeholder | Notes that `for...of` / `for...in` / `forEach` are covered with arrays |
| `76_While.js` | `while` loop | Counting 0..9, multiplication table with `while` |
| `77_Do_While.js` | `do...while` loop | Always runs at least once; `10 < 10` still prints once |
| `78_Do_While.js` | `do...while` — retry | Simulates a 3-attempt retry mechanism |
| `79_IQ.js` | IQ — `while` countdown | Counts down from 5 to 1 |
| `80_IQ.js` | IQ — `do...while` + `setTimeout` | Prints 3, 2, 1 then waits 2s before "GO!!!!" |
| `81_IQ.js` | IQ — `continue` | Skips iteration `i === 1` with `continue` |
| `82_IQ.js` | IQ — `do...while` bug | Counter that runs once — `n` is never incremented |

## Concepts covered

- **`for` loop** — `for (init; condition; update)` when you know the iteration count in advance.
- **`while` loop** — `while (condition)` when you loop until something changes. Condition is checked **before** the body.
- **`do...while` loop** — `do { ... } while (condition)`. Body always runs **at least once** because the condition is checked at the end.
- **`continue`** — skips the rest of the current iteration and jumps to the next one.
- **`setTimeout` inside loops** — async timing combined with synchronous loop execution.
- **Infinite loops** — when the condition never becomes `false`. Either intentional (server) or a bug (forgotten increment).
- **Retry pattern** — `do...while` is a natural fit for "try at least once, retry on failure".

---

### 71_For_loop.js

Introduces the `for` loop by contrasting repetitive `console.log` statements with a clean loop.

```js
// Without loop (copy-paste):
// console.log(1);
// console.log(2);
// ...
// console.log(10);

// With for loop:
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
```

A `for` loop can iterate over arrays, objects, strings, ranges, and any collection.

---

### 72_For_loop.js

Uses `prompt()` (browser) and `readline` (Node) to read a number, then prints its multiplication table.

```js
// Browser version:
let num = prompt("Enter a number:");
num = Number(num);
for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + num * i);
}
```

Expected output for input `5`:
```bash
5 x 1 = 5
5 x 2 = 10
...
5 x 10 = 50
```

---

### 73_For_Loop2.js

Demonstrates counting patterns, `String.repeat()`, and input validation.

```js
for (let i = 0; i <= 9; i++) {
    console.log(i);  // 0, 1, 2, ..., 9
}
```

Then draws a right-angle triangle:
```js
let a = 5;
for (let s = 1; s <= a; s++) {
    console.log("*".repeat(s));
}
// Output:
// *
// **
// ***
// ****
// *****
```

---

### 74_IQ.js

Interview questions on `for` loop behavior.

```js
// Loop that never runs:
let pramod = 1;
for (; pramod > 1;) {
    console.log("Hello");
}

// Conditional gift logic:
let somya = 16;
// if somya > 15 → get an iPhone
```

---

### 75_For_Of_In_Each.js

Placeholder file. Notes that `for...of`, `for...in`, and `forEach` will be introduced alongside arrays in Chapter 11.

---

### 76_While.js

Basic `while` loop — counting and multiplication table.

```js
let i = 0;
while (i <= 9) {
    console.log(i);
    i++;
}
// 0, 1, 2, ..., 9
```

---

### 77_Do_While.js

`do...while` guarantees the body runs before the condition is checked.

```js
let a = 10;
do {
    console.log("a is " + a);     // runs once
    a++;
} while (a < 10);
// Output: a is 10
```

---

### 78_Do_While.js

Retry pattern — attempt an operation up to N times.

```js
let retryCount = 0;
do {
    console.log("Execute the code!");
    console.log("Retrying... " + retryCount);
    retryCount++;
} while (retryCount < 3);
// Output:
// Execute the code!
// Retrying... 0
// Execute the code!
// Retrying... 1
// Execute the code!
// Retrying... 2
```

---

### 79_IQ.js

Countdown from 5 to 1 using `while`.

```js
let i = 5;
while (i > 0) {
    console.log(i);
    i--;
}
// 5, 4, 3, 2, 1
```

---

### 80_IQ.js

Prints 3, 2, 1 immediately via `do...while`, then schedules "GO!!!!" after 2 seconds.

```js
let count = 3;
do {
    console.log(count);
    count--;
} while (count > 0);

setTimeout(() => console.log("GO!!!!"), 2000);
```

---

### 81_IQ.js

`continue` skips `i === 1`.

```js
for (let i = 0; i <= 2; i++) {
    if (i === 1) continue;
    console.log(i);
}
// 0, 2
```

---

### 82_IQ.js

`do...while` that runs once — `n` is never incremented inside the loop (teaching moment / bug).

```js
let n = 1;
do {
    console.log(n);
    // n++ is missing — infinite loop if condition stays true
} while (n < 3);
// Output: 1
// (then runs forever because n never reaches 3)
```

---

## Loop comparison

| Loop | When to use | Condition checked |
|------|-------------|-------------------|
| `for` | Known iteration count | Before body |
| `while` | Unknown count, may run 0 times | Before body |
| `do...while` | Must run at least once | After body |
| `for...of` | Over iterable values (arrays, strings) | Per element |
| `for...in` | Over object keys / array indices | Per key |
| `forEach` | Array method with callback | Per element |
| `continue` | Skip current iteration | Inside body |

## How to run

```bash
node "LearnPlaywright/Chapter_10_Loops/71_For_loop.js"
node "LearnPlaywright/Chapter_10_Loops/72_For_loop.js"
node "LearnPlaywright/Chapter_10_Loops/73_For_Loop2.js"
node "LearnPlaywright/Chapter_10_Loops/76_While.js"
node "LearnPlaywright/Chapter_10_Loops/77_Do_While.js"
```

## Takeaway

Pick the loop that matches your intent: `for` when you know how many times, `while` when you don't, `do...while` when it must run at least once, and `for...of` / `forEach` when working with arrays. Watch out for missing increment statements — they're the #1 cause of infinite loops.
