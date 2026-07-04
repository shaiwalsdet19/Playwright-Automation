# Chapter 04 - JS Concepts (Variables & Hoisting)

Deep dive into JavaScript variable declarations (`var`, `let`, `const`), scoping rules (function scope vs block scope), hoisting behavior, and practical examples for QA engineers.

## Concepts covered

- **`var` declaration** — function-scoped, hoisted with `undefined`
- **`let` declaration** — block-scoped, temporal dead zone
- **`const` declaration** — block-scoped, read-only reference
- **Hoisting** — `var` declarations hoisted, `let`/`const` in TDZ
- **Function scope vs block scope** — how visibility differs
- **Temporal dead zone** — accessing `let`/`const` before declaration
- **Interview questions** — practical QA scenarios

### Files
- `09_var_let_const.js` — var, let, const basics with scope examples
- `10_function.js` — Functions in JavaScript
- `11_var_explained.js` — var keyword explained
- `12_let_people_love.js` — let keyword and why it's preferred
- `13_const_explained.js` — const keyword explained
- `14_var_functionscope.js` — var and function scope
- `15_let_scope.js` — let and block scope
- `16_Hoisting.js` — Hoisting concept
- `17_hoisting_function.js` — Function hoisting
- `18_let_hoisting.js` — let hoisting behavior
- `19_let_hoisting_blocked.js` — Temporal dead zone with let
- `20_let_const.js` — let vs const comparison
- `21_Jr_QA.js` — Practical QA interview questions

## How to run

```bash
node "LearnPlaywright/Chapter_04_JS_Concepts/09_var_let_const.js"
node "LearnPlaywright/Chapter_04_JS_Concepts/10_function.js"
node "LearnPlaywright/Chapter_04_JS_Concepts/16_Hoisting.js"
```
