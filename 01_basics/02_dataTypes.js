"use strict";   // treat all JS code as newer version

// alert( 3 + 3);  // we are using nodejs, not browser

console.log(3 + 3);   console.log("hello")         // code readability should be high 

let name = "James";
let age = 15;
let isLoggedIn = false;
let state = null;

// primitive =>>
// number => 2 to power 53
// bigint
// string => " "
// boolean => true/false   (as considered 1 / 0)
// null  => standalone value
// undefined
// symbol => unique

// non- primitive =>
// object

console.log(typeof age);  // number
console.log(typeof null); // object 
console.log(typeof undefined); // undefined