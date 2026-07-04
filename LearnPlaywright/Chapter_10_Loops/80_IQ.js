const { time } = require("node:console");

let i = 3;
do {
    console.log(i);
    i--;
} while (i >=  1);
setTimeout(() => {  
    console.log(" 3, 2, 1");
}, 2000);
console.log("GO!!!!");