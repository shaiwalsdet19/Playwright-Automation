let a = 10;
do { // Statement
    console.log(a); // 10, Times -> 1
    a++; // Increment
} while (a < 10); // Condition is false but do block will execute at least once.

let b = 0; // Init
do { // Statement
    console.log(b * 2); // 0 to 9, Times -> 10
    b++; // Increment
} while (b < 10);   // 0 to 9, Times -> 10