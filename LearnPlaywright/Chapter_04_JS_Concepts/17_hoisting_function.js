
// Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their containing scope during the compilation phase.
//  This means that you can use variables and call functions before they are declared in the code. However, only the declarations are hoisted, not the initializations.
function getUserStatus() { // JS Engine
    //var status_code; JS Engine (optimized the code)
    console.log(status_code); // This will print undefined, demonstrating that the variable status_code is hoisted to the top of the getUserStatus function but is not initialized until the line where it is assigned the value "Active". The variable status_code exists in memory but has not been assigned a value yet, resulting in undefined when accessed before initialization.
    var status_code = "Active";
    console.log(status_code);
}

getUserStatus();





// Note: var is function-scoped, so status is hoisted to
// the top of getUserStatus(), NOT the global scope.