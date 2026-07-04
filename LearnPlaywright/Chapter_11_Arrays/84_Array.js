// Creating Arrays 
// Array literal (preferred)
// An array can hold any type of data, including numbers, strings, objects, and even other arrays.
let browsers = ["Chrome", "Firefox", "Safari"];

// Array constructor
let browsers2 = new Array("Chrome", "Firefox", "Safari");
console.log(browsers); // ["Chrome", "Firefox", "Safari"]
console.log(browsers2); // ["Chrome", "Firefox", "Safari"]

// Array constructor with a single numeric argument creates an array of that length
let browsers3 = new Array(3);
console.log(browsers3); // [undefined, undefined, undefined]
// Array constructor with multiple arguments creates an array with those values
let browsers4 = new Array("Chrome", "Firefox", "Safari");
console.log(browsers4); // ["Chrome", "Firefox", "Safari"]  


let scores = new Array(3);// here the 3 is length
scores[0] = 1;
scores[1] = 1;
scores[2] = 1;
let scores2 = new Array(1, 2, 3); // here the 1,2,3 are values
console.log(scores); // [1, 1, 1]
console.log(scores2); // [1, 2, 3]

let numbers = new Array(100, 200, 300, 400);// here the 100,200,300,400 are values, not length
console.log(numbers); // [100, 200, 300, 400]
console.log(numbers.length); // 4

// Array.of() method creates a new Array instance with a variable number of arguments, regardless of number or type of the arguments.
let test = Array.of(10, 20, 30, 40, 50); // [10, 20, 30, 40, 50]
console.log(test); // [10, 20, 30, 40, 50]

let test2 = Array.of("alfa", 4, true, null); // ["alfa", 4, true, null]
console.log(test2); // ["alfa", 4, true, null]

// Array.from() method creates a new Array instance from an array-like or iterable object.
let str = "hello";
let arrFromStr = Array.from(str);
console.log(str); // "hello"
console.log(arrFromStr); // ["h", "e", "l", "l", "o"]
console.log(arrFromStr.length); // 5  

let chars = Array.from("hello"); 
console.log(chars); // ["h", "e", "l", "l", "o"]

// let numbers1 = Array.from("123456789");
// console.log(numbers1);