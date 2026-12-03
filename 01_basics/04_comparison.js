// simple comparision like same data types work normally (predictable)
// console.log(2 > 3);  false
// console.log(4 < 7);  true
// console.log(3 <= 9);  true
// console.log(12 >= 34);  false
// console.log(12 == 21);  false
// console.log(43 != 32);  true


// different data type comparision work abnormally like unpredictable.avoid this type of conversions

// console.log("2" > 1);  // true
// console.log("02" > 1); // true

console.log(null > 0);  // false
console.log(null == 0); // false
console.log(null < 0);  // false
console.log(null >= 0); // true
// The reason is that an equality check == and comparisons > < >= <= work differently.
// Comparisons convert null to a number, treating it as 0. 
// That's why null >= 0 is true and null > 0 is false.

console.log(undefined <= 0); // to check undefined with > = <= >= == all gives false.


// == and === comparision, === check strictly data type

console.log("23" == 23);  // true
console.log("2" === 2);   // false


