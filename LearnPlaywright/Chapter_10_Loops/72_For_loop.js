
// let i;
// let num = prompt("Enter a number to print its multiplication table:"); // Taking input from the user
// for (i = 1; i <= 10; i++) {
//    console.log(num*i);
// }

//The ReferenceError occurs because prompt() is a browser-only API (part of the window object). It doesn't exist in Node.js, which is what your JavaScript runtime is.
// Since you're using Playwright (which runs on Node.js), the prompt function is not defined, causing a ReferenceError: prompt is not defined.
// You can fix it by using Node.js's readline module instead:
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Enter a number: ", (num) => {
    num = Number(num);  // convert string to number
  for (let i = 1; i <= 10; i++) {
    console.log(num * i);
  }
  readline.close();
});
// Or if this is meant to run in a browser (like a Playwright page context), you'd use page.evaluate() to run prompt() inside the browser page.