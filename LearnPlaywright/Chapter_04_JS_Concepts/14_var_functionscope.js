var a = 10; // Global Scope
console.log(a);
// Defination of the function
function printHello() {
    console.log("Hello TheTestingAcademy!");
    var a = 20; // Local Scope
    console.log(a);
    if (true) {
        var a = 30;
        console.log(a); // 30
    }
    console.log("F ->", a); // This will print 30, demonstrating that the variable a declared with var inside the if block is function-scoped and affects the variable a in the entire function scope, including outside the if block. The variable a inside the printHello function is separate from the global variable a, and its value is overwritten within the function scope due to var's function scoping behavior.
}

console.log("G ->", a); // This will print 10, demonstrating that the variable a in the global scope is not affected by the variable a declared inside the printHello function. The variable a inside the function is a separate variable that is local to the function and does not interfere with the global variable a.

printHello();