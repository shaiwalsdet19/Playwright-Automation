// No Switch
// 0 - Sunday, 1 - Monday, 2 - Tue.....
// No switch statement -> it is used to execute a block of code based on the value of a variable.
// it is an alternative to if-else statement when we have multiple conditions to check.
// it is more readable and easier to maintain than if-else statement when we have multiple conditions to check.
let day = 2;
switch (day) {
    case 0: 
        console.log("Sunday — Rest Day"); 
    case 1: 
        console.log("Monday — Sprint Planning");
    case 2:
        console.log("Tuesday — Development");
    case 3:
        console.log("Wednesday — Code Review");
    case 4:
        console.log("Thursday — Testing");
    case 5:
        console.log("Friday — Deployment & Retro");
    case 6:
        console.log("Saturday — Rest Day");
    default:
        console.log("Invalid day value");
}