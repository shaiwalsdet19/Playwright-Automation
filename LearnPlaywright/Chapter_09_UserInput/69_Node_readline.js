const readline = require("readline"); // readline is a built-in module in Node.js that provides an interface for reading data from a 
// readable stream (such as process.stdin) one line at a time. it is used to take input from the user in command line applications.

// In this example, we are using the readline module to take input from the user and check if the number is even or odd.
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", (input) => {
    let num = Number(input);

    if (num % 2 === 0) {
        console.log(num + " is Even");
    } else {
        console.log(num + " is Odd");
    }

    rl.close();
});