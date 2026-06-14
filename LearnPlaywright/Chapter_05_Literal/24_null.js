let no_audi = null;
let two_audi;

let age = 0;

let audi = "";
console.log(typeof audi); // This will print "string" to the console, indicating that the variable 'audi' is of type string, even though it is an empty string.

console.log(typeof no_audi); // This will print "object" to the console, which is a known quirk in JavaScript where the typeof operator returns "object" for null values.
//  Despite this, null is not actually an object; it represents the intentional absence of any object value.   
console.log(typeof age); // This will print "number" to the console, indicating that the variable 'age' is of type number, even though its value is 0.
//  In JavaScript, 0 is considered a valid number and is not treated as null or undefined.
console.log(typeof two_audi); // This will print "undefined" to the console, indicating that the variable 'two_audi' has been declared but has not been assigned a value, which is why it is of type undefined. 