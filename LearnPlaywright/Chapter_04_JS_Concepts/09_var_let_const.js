var v = 10; // This is a variable declaration using var. The variable v is assigned the value 10.
let l = 20; // This is a variable declaration using let. The variable l is assigned the value 20.
const c = 30; // This is a variable declaration using const. The variable c is assigned the value 30 and cannot be reassigned.

var browser = "chrome"; // This variable can be reassigned to a different value later in the code.
var browser = "firefox"; // This is valid and will reassign the value of browser to "firefox".
browser = "edge"; // This is also valid and will reassign the value of browser to "edge".

//for function scope
function testVar() {
    var x = 10; // This variable is function-scoped and can be accessed anywhere within the testVar function.
    console.log(x); // Output: 10
}
testVar(); // This will call the testVar function and print the value of x, which is 10.
//testVar(x); // This will cause an error because x is not defined outside the testVar function. The variable x is only accessible within the scope of the testVar function.
// console.log(x); // This will cause an error because x is not defined outside the testVar function.

//for block scope
if (true) {
    let y = 20; // This variable is block-scoped and can only be accessed within this if block.
    console.log(y); // Output: 20
}
// console.log(y); // This will cause an error because y is not defined outside the if block.


// for, functions

var testCases = ["login", "logout", "signup"];

for (var i = 0; i < testCases.length; i++) {
    console.log("Running test:", testCases[i]);
}

console.log("Loop counter leaked outside:", i); // This will print 3, which is the value of i after the loop has completed, demonstrating that var does not have block scope.