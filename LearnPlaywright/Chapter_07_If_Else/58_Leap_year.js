// Leap Year Check

Rules:

// Divisible by 4 AND not divisible by 100 → Leap year
// OR divisible by 400 → Leap year
// Else → Not a leap year

let year = 2024;

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log(year + " is a Leap Year");
} else {
    console.log(year + " is NOT a Leap Year");
}

let year2 = 2020;
if ((year2 % 4 === 0 && year2 % 100 !== 0) || (year2 % 400 === 0)) {
    console.log(year2 + " is a leap year.");
} else {
    console.log(year2 + " is not a leap year.");
}   
