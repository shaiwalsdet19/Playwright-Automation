// Template literally. 

let firstname = "Shaiwal";
let fullname = `Hi ${firstname} Singh`; // Template literals allow for embedding expressions inside string literals using `${}` syntax. 
// In this case, the value of the variable `firstname` is inserted into the string, resulting in "Hi Shaiwal Singh".
console.log(fullname);


let env = "staging";
env = "prod";
const userId = 12345;
const apiUrl = `https://api-${env}.tekion.com/users/${userId}`;
console.log(apiUrl); // This will print "https://api-prod.tekion.com/users/12345" to the console, demonstrating how template literals can be used to construct dynamic URLs based on variable values.

// Playwright
const rowIndex = 3;
const columnName = "email";
await page.locator(`[data-row="${rowIndex}"] [data-col="${columnName}"]`).click(); // This will click on the element that matches the specified row index and column name in a table or grid structure on the page.

// Logs
const testName = "Login Test";
const status = "FAILED";
const duration = 2.3;
console.log(`[${status}] ${testName} completed in ${duration}s`); // This will print "[FAILED] Login Test completed in 2.3s" to the console.


const testCase = "checkout_flow";
const timestamp = Date.now();
await page.screenshot({ path: `screenshots/${testCase}_${timestamp}.png` }); // This will take a screenshot and save it with a dynamic filename based on the test case and timestamp.


const username = "shaiwal.singh";
const role = "admin";

const payload = `{
  "user": "${username}",
  "role": "${role}",
  "timestamp": "${new Date().toISOString()}" // This will include the current date and time in ISO format in the payload.
}`;
console.log(payload);