let browser = ['chrome', 'firefox', 'safari', 'opera', 'edge'];
console.log(browser.length); // 5
console.log(browser); // ['chrome', 'firefox', 'safari', 'opera', 'edge']

browser.pop();
console.log(browser);// ['chrome', 'firefox', 'safari', 'opera']

let removed = browser.shift();
console.log(browser); // ['firefox', 'safari', 'opera']
console.log(removed); // 'chrome'

browser.unshift('chrome');
console.log(browser); // ['chrome', 'firefox', 'safari', 'opera']

// Remove 'opera' from the array
browser.splice(3, 1);
console.log(browser); // ['chrome', 'firefox', 'safari']
// Add 'opera' back to the array
browser.push('opera');
console.log(browser); // ['chrome', 'firefox', 'safari', 'opera']   

for (let i = 0; i < browser.length; i++) 
 {
    console.log(browser[i]);
    if (browser[i] === "opera") {
        console.log("Opera is removed from the selenium!");
    }
}