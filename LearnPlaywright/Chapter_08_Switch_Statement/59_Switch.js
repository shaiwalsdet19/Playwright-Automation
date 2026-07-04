let day = 2; // 1 - mon, 2. - tue
// switch statement -> it is used to execute a block of code based on the value of a variable. 
// it is an alternative to if-else statement when we have multiple conditions to check. 
// it is more readable and easier to maintain than if-else statement when we have multiple conditions to check.
switch (day) {
    case 1: // case 1 means if day is equal to 1 then execute the block of code inside this case.
        console.log('Mon');
        break; // break statement is used to exit the switch statement.
        //  if we don't use break statement then it will execute the next case also. 
        // so it is important to use break statement after each case.
        
    case 2: // case 2 means if day is equal to 2 then execute the block of code inside this case.
        console.log('Tue');
        let a = 10;
        let b = 30;
        console.log(a + b);
        break;
    case 3: // case 3 means if day is equal to 3 then execute the block of code inside this case.
        console.log('Wed');
        break; 
    case 4: // case 4 means if day is equal to 4 then execute the block of code inside this case.
        console.log('Thur');
        break;
    case 5: // case 5 means if day is equal to 5 then execute the block of code inside this case.
        console.log('Fri');
        break;
    case 6: // case 6 means if day is equal to 6 then execute the block of code inside this case.
        console.log('Sat');
        break;
    case 7: // case 7 means if day is equal to 7 then execute the block of code inside this case.
        console.log('Sun');
        break;
    default: // default means if day is not equal to any of the above cases then execute the block of code inside this default case.
        console.log("No idea which day it is");
}