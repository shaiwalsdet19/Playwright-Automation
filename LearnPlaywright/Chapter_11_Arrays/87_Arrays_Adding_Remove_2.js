let arr = [1, 2, 3];
arr.push(4, 5, 6);
console.log(arr);
// arr = [1, 2, 3, 4, 5, 6]
// index=0,1,2,3,4,5

//splice(start, deleteCount, ...itemsToAdd) // start = index to start, deleteCount = how many to delete, itemsToAdd = items to add
arr.splice(2, 1, 9); // add 9 at index 2 and remove 1 item from index 2
console.log(arr); // [1, 2, 9, 4, 5, 6]

// arr.splice(2, 0, 99); // add
// arr.splice(2, 1, 99); // repace
// console.log(arr);


// arr = [1, 2, 3, 4, 5, 6]
// index=0,1,2,3,4,5

arr.splice(1, 2, 10, 20); // add 10, 20 at index 1 and remove 2 items from index 1
console.log(arr); // [1, 10, 20, 4, 5, 6]