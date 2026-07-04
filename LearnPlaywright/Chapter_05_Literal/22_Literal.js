let age = "pramod"; // This is a string literal assigned to the variable 'age'.
let isStudent = true; // This is a boolean literal assigned to the variable 'isStudent'.
let pi = 3.14; // This is a numeric literal assigned to the variable 'pi'.
let name = 'Alice'; // This is a string literal assigned to the variable 'name'.
let nullValue = null; // This is a null literal assigned to the variable 'nullValue'.
let undefinedValue; // This variable is declared but not assigned, so it has the value 'undefined'.

// typeof - operatr - It will tell you what is a data type that it has. 
// The typeof operator is used to determine the type of a variable or expression in JavaScript. It returns a string indicating the type of the operand. Here are some examples:
console.log(typeof age);
console.log(typeof pi);
console.log(typeof isStudent);
console.log(typeof nullValue); // This will print "object" due to a historical quirk in JavaScript, even though null is not actually an object.
console.log(typeof undefinedValue); // This will print "undefined" since the variable is declared but not assigned a value.