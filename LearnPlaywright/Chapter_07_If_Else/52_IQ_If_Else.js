 if ("hello") console.log("String is truthy"); // // "hello" = truthy
if (42) console.log("Number is truthy"); // 42 = truthy, it is a valid number and it is not zero. 
// In JavaScript, any non-zero number is considered truthy, meaning it will evaluate to true in a boolean context. 
// Therefore, when you use the number 42 in a conditional statement or any boolean context, it will be treated as true.

if ({}) console.log("Empty object is truthy!"); // {} = truthy, it is an empty object literal. 
// In JavaScript, an empty object is considered truthy, meaning it will evaluate to true in a boolean context. 
// This is because an empty object is still an object, and objects are generally considered truthy in JavaScript. 
// Therefore, when you use an empty object in a conditional statement or any boolean context, it will be treated as true.

if ([]) console.log("Empty array is truthy!"); // [] = truthy, it is an empty array literal. 
// In JavaScript, an empty array is considered truthy, meaning it will evaluate to true in a boolean context. 
// This is because an empty array is still an object (arrays are a type of object in JavaScript), and objects are generally considered truthy. 
// Therefore, when you use an empty array in a conditional statement or any boolean context, it will be treated as true.

if ("") console.log("Won't print"); // "" = falsy
if (null) console.log("Won't print"); // null = falsy, it represents the intentional absence of any object value.
if (undefined) console.log("Won't print"); // undefined = falsy, it means a variable has been declared but has not been assigned a value yet.
if (NaN) console.log("Won't print"); // NaN (Not-a-Number) is a special value in JavaScript that represents an invalid number. It is considered falsy, meaning it will evaluate to false in a boolean context. NaN can result from operations that do not yield a meaningful numeric result, such as dividing zero by zero or taking the square root of a negative number.
if (false) console.log("Won't print"); // false = falsy
if (0) console.log("Won't print"); // 0 = falsy, it is a valid number but it is considered falsy in JavaScript. It represents the absence of any quantity or value. In a boolean context, 0 will evaluate to false, while any non-zero number will evaluate to true.

//ANY NUMBER = 1,2,3,34,32,2,- TRUTH
//0= FALSE

let name = 0;
if (name) {
    console.log("Hi");
} else {
    console.log("Bye");
}