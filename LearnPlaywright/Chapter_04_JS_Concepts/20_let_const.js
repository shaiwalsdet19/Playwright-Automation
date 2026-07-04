console.log(c); // This will cause a ReferenceError because variables declared with const are not hoisted in the same way as var.
console.log("Hei");


const c = "Shaiwal Singh"; // This will cause a ReferenceError because variables declared with const are not hoisted in the same way as var. 
// They are in a temporal dead zone (TDZ) from the start of the block until the declaration is processed, meaning you cannot access them before they are declared. 
// In this case, trying to access c before its declaration will result in a ReferenceError.

console.log(c); // This will print "Shaiwal Singh", demonstrating that the variable c is initialized with the value "Shaiwal Singh" after its declaration. 
// Once the variable c is declared and initialized, it can be accessed without any issues, and it will retain its value since const variables cannot be reassigned.