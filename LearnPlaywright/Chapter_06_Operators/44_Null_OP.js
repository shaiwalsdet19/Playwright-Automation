//??

console.log(null >= 0); //  null is not greater than or equal to 0, false
console.log(null === 0); // null is only equal to undefined, null is not equal to 0, false, empty string, undefined
console.log(null > 0); // null is not greater than 0, false

// ??  Nullish
let amul = null;
let milk_required = amul ?? "nandani milk"; // if amul is null or undefined, then use "nandani milk", otherwise use the value of amul
console.log(milk_required);