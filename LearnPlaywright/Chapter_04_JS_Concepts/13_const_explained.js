const BASE_URL = "https://singhhardware.com";
//const BASE_URL = "https://google.com"; 
//BASE_URL = "https:/ / staging.thetestingacademy.com"; 
// TypeError: Assignment to constant variable.
console.log("Base URL:", BASE_URL); // This will print "Base URL: https://app.thetestingacademy.com" to the console, demonstrating that the value of the constant variable BASE_URL cannot be changed after it has been assigned.

let name = "pending";
let name1 = "done";
console.log(name);
{
    let name = "Dutta";
    console.log(name);
}
console.log(name);

function say() {
    let name = "Dutta";
    console.log(name);
}
say();
say();