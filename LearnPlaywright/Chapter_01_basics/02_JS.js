let x = 10;
let y = 20;

let sum = x + y;
console.log("The sum of x and y is: " + sum);

let product = x * y;
console.log("The product of x and y is: " + product);

let difference = y - x;
console.log("The difference between y and x is: " + difference);

let quotient = y / x;
console.log("The quotient of y divided by x is: " + quotient);

let isGreater = x > y;   // This will evaluate to false since 10 is not greater than 20
console.log("Is x greater than y? " + isGreater);

let isEqual = x === y;  // This will evaluate to false since 10 is not equal to 20
console.log("Is x equal to y? " + isEqual);

let isLessOrEqual = x <= y; // This will evaluate to true since 10 is less than or equal to 20
console.log("Is x less than or equal to y? " + isLessOrEqual);

let isNotEqual = x !== y;  // This will evaluate to true since 10 is not equal to 20
console.log("Is x not equal to y? " + isNotEqual);      

let remainder = y % x;  // This will evaluate to 0 since 20 divided by 10 leaves no remainder
console.log("The remainder of y divided by x is: " + remainder);

let incrementX = x++;  // This will return the current value of x (10) and then increment it to 11
console.log("Value of x before incrementing: " + incrementX);
console.log("Value of x after incrementing: " + x);

let decrementY = y--;   // This will return the current value of y (20) and then decrement it to 19
console.log("Value of y before decrementing: " + decrementY);
console.log("Value of y after decrementing: " + y);

let exponentiation = x ** 2;  // This will evaluate to 121 since x is now 11 and 11 raised to the power of 2 is 121
console.log("The value of x raised to the power of 2 is: " + exponentiation);   

let combinedString = "The value of x is: " + x + " and the value of y is: " + y;  // This will concatenate the string with the values of x and y, resulting in "The value of x is: 11 and the value of y is: 19"
console.log(combinedString);

let templateLiteral = `The value of x is: ${x} and the value of y is: ${y}`;   // This will use template literals to embed the values of x and y directly into the string, resulting in "The value of x is: 11 and the value of y is: 19"
console.log(templateLiteral);

let isXGreaterThanY = x > y ? "x is greater than y" : "x is not greater than y";   // This will use the ternary operator to evaluate whether x is greater than y. Since x (11) is not greater than y (19), it will return "x is not greater than y"
console.log(isXGreaterThanY);

