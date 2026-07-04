let num = prompt("Enter a number:"); // prompt is used to take input from the user. it will return a string value. 
// so we need to convert it to number before performing any mathematical operations on it.

num = Number(num);  // convert string to number

if (num % 2 === 0) {
    console.log(num + " is Even");
} else {
    console.log(num + " is Odd");
}

//The ReferenceError occurs because prompt() is a browser-only API (part of the window object). It doesn't exist in Node.js, which is what your JavaScript runtime is.
// Since you're using Playwright (which runs on Node.js), the prompt function is not defined, causing a ReferenceError: prompt is not defined.
// You can fix it by using Node.js's readline module instead:
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Enter a number: ", (num) => {
  for (let i = 1; i <= 10; i++) {
    console.log(num * i);
  }
  readline.close();
});
// Or if this is meant to run in a browser (like a Playwright page context), you'd use page.evaluate() to run prompt() inside the browser page.