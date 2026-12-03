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

// **************************** Operations ******************************

let value = 3
let negValue = -value
console.log(negValue);  // -3

console.log(2 + 2); // addition
console.log(2 - 2); // substraction
console.log(2 * 2); // multiplication
console.log(2 ** 2); // power of
console.log(2 / 2);  // division
console.log(2 % 2);  // reminder

let str1 = "Tom"
let str2 = " jerry"
console.log(str1 + str2);  // concatenation

console.log("1" + 2);  // 12
console.log(2 + "1");  // 21
console.log("1" + 2 + 2); // 122
console.log(1 + 2 + "2"); // 32

console.log( (3 + 3) * 5 % 3);  // prefered this but don't write confusion code it should be readable

let num1, num2, num3
num1 = num2 = num3 = 2 + 2     // tricky part all variable store same value

console.table([num1,num2, num3]);

// prefix increment/ decrement

let aa = 23;
let inc = ++aa;
let dec = --inc;

console.log( aa + " " + inc + " " + dec);  // 24 23 23

// postfix increment/ decrement

let bb = 5;
let incr = bb++;
let decr = incr--;
console.log(bb + " " + incr + " " + decr);  // 6 4 5

