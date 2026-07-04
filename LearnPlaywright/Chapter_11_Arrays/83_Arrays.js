// Arrays are used to store multiple values in a single variable.
// An array is a special variable, which can hold more than one value at a time.
// In JavaScript, arrays are written with square brackets [].
// Each value in an array has a numeric position known as its index. The first item has an index of 0, the second item has an index of 1, and so on.
// An array can hold many values under a single name, and you can access the values by referring to an index number.
// An array can hold any type of data, including numbers, strings, objects, and even other arrays.
// Syntax: let arrayName = [value1, value2, value3, ...];
let fruits = []; // empty array
let fruits_fresh = ["apple", "banana", "cherry"]; // length = 3, Index - 0,1,2
console.log(fruits_fresh[0]); // apple
console.log(fruits_fresh[1]); // banana
console.log(fruits_fresh[2]); // cherry

let arr = [10, 20, 30, 40]; // length = 4, Index - 0,1,2,3

console.log(arr[0]); // 10
console.log(arr[3]); // 40
console.log(arr[4]); // undefined

let testResults = ["pass", "fail", "pass", "skip"]; // length = 4, Index - 0,1,2,3
let mixed = [1, "hello", true, null]; // JS arrays can hold any type. // length = 4, Index - 0,1,2,3
console.log(mixed[0]); // 1
console.log(mixed[1]); // hello
console.log(mixed[2]); // true
console.log(mixed[3]); // null
console.log(testResults.length); // 4