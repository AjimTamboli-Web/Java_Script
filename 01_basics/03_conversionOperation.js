let score = "33abc";

console.log(typeof score);     // string
console.log(typeof(score));    // string

let valueInNumber = Number(score)
console.log(typeof valueInNumber);  // number
console.log(valueInNumber);      // NaN (not an number)

// "33" => convert 33
// "33abc" => not convert NaN
// true => 1; false => 0

let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn); // true

// 1 => true; 0 => false
// "" => false
// "jey" => true

let someNumber = 33;
let stringNumber = String(someNumber);
console.log(stringNumber); // 33
console.log(typeof stringNumber); // string