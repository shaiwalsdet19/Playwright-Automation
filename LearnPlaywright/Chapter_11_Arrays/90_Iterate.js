// Iterate - Go from one to another. // 

let tests = ["login", "checkout", "search"];

for (let i = 0; i < tests.length; i++) {
    console.log(tests[i]);
}

console.log(tests); // ["login", "checkout", "search"]
console.log('----');
// for...in (cleanest for indexes)
for (let i in tests) {
    console.log(i, " -> ", tests[i]); // index = in
}

console.log("----------------------1");
// forEach (cleanest for values)
tests.forEach((i) => {
    console.log(i);
});

console.log("----------------------2");

// for...of (cleanest for values)
for (test of tests) {
    console.log(test);
}

console.log("----");

tests.forEach((i, index) => {
    console.log(i, index);
});

console.log("----");

let students = ["methis", "senthil", "ajay", "rahul"];

for (let student in students) {
    console.log(student, " -> ", students[student]); // index = in
}

console.log("----");

for (let [i, test] of tests.entries()) {
    console.log(i, test);
}