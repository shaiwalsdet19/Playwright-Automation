let x = "global";

if (true) {
    // TDZ for block-scoped "x" starts here
    // TDZ (Temporal Dead Zone) is the time between the start of the block and the declaration of the variable. 
    // During this time, the variable cannot be accessed and will throw a ReferenceError if you try to access it.
    // console.log(x);   // ReferenceError (NOT "global"!)
    let x = "block";     // TDZ ends
    console.log(x);      // "block"
}

console.log(x);      // "global" (the outer "x" is unaffected by the inner one)