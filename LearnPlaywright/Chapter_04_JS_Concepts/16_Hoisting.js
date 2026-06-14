//hoisting : means that we can use a variable before declaring it.
console.log(name); // This will print undefined, demonstrating that the variable name is hoisted to the top of its scope but is not initialized until the line where it is declared. The variable name exists in memory but has not been assigned a value yet, resulting in undefined when accessed before initialization.
var name = "Shaiwal Singh";
console.log(name); // This will print "Shaiwal Singh", demonstrating that the variable name is initialized with the value "Shaiwal Singh" after it has been hoisted to the top of its scope.
// JS Engine
// LINE BY LINE, , JIT Compilation

console.log(greeting);
var greeting = "Hello";
console.log(greeting);

// Behind the scenes:

// var greeting;              <-- hoisted with undefined
// console.log(greeting);    <-- undefined
// greeting = "Hello!";      <-- assignment stays in place
// console.log(greeting);    <-- "Hello!"


// var a;
console.log(a);
var a = "Pramod";
console.log(a);