//Access and Modifying Arrays
let fruits = ["apple", "banana", "cherry"];
console.log(fruits); // ["apple", "banana", "cherry"] 
console.log(fruits[0]); // "apple"
console.log(fruits[1]); // "banana"
console.log(fruits[2]); // "cherry"

console.log(fruits.at(-1)); // "cherry"
console.log(fruits.at(-2)); // "banana"
console.log(fruits.at(-3)); // "apple"

fruits[1] = "blueberry";
console.log(fruits); // ["apple", "blueberry", "cherry"]    



let statuses = ["pass", "fail", "skip"]; // ["pass", "fail", "skip"]
console.log(statuses[0]); // "pass"
console.log(statuses[2]); // "skip"

// Accessing the last element using length property
console.log(statuses[statuses.length - 1]); // "skip"
console.log(statuses.at(-1)); // "skip"
console.log(statuses.at(-2)); // "fail"
console.log(statuses.at(-3)); // "pass"
// console.log(statuses.at(-4)); undefined

// Modify
statuses[1] = "blocked";
console.log(statuses);
