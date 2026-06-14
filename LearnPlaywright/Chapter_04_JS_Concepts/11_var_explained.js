var a = 10; //Global scope
// The variable a is declared using var and assigned the value 10. This variable is in the global scope, meaning it can be accessed from anywhere in the code.
// var is a function scoped variable declaration keyword in JavaScript. When you declare a variable using var, it is scoped to the nearest function block. If there is no function block, it becomes a global variable. This means that if you declare a variable using var inside a function, it will only be accessible within that function and not outside of it. However, if you declare a variable using var outside of any function, it will be accessible throughout the entire code, including inside functions.   
function testVar() {
    var b = 20; // Function scope
    console.log(a); // Accessing global variable
    console.log(b); // Accessing function-scoped variable
}
testVar();

function printHello() {
    console.log("hello Shaiwal Singh");
    var a = 30; //local variable
    console.log (a);
    if (true) {
        var a = 40; // This will overwrite the previous value of a within the function scope due to var's function scoping behavior
        console.log(a); // This will print 40, demonstrating that the variable a has been overwritten within the function scope.    
    }
    console.log(a); // This will also print 40, showing that the variable a has been overwritten within the function scope and retains the last assigned value. 
    // printHello(); // This will cause a stack overflow error because the function is calling itself indefinitely without a base case to stop the recursion. The function printHello is defined to call itself, which creates an infinite loop of function calls until the call stack limit is reached, resulting in a stack overflow error.
    var a = 50; // This will overwrite the previous value of a within the function scope due to var's function scoping behavior
    console.log(a); // This will print 50, demonstrating that the variable a has been overwritten within the function scope.    
}
printHello();