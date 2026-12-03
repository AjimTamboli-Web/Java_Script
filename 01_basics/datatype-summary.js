// JavaScript is dynamically typed language

// primitives
// call by value
// 7 => String, Number, Boolean, null, undefined, Symbol, BigInt

const priString = "Jeery"
const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userName; // (undefined)

// symbol use for uniqueness
const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id === anotherId);   // false

const bigNumber = 2343224352234n


// non-primitive (reference type)

// Array, Objects, Functions

const heros = ["Thor","Groot","Rocket","Hulk"]

let myObj = {
    name: "james bond",
    no: 700,
    city: "England"
}

const myfun = function(){
    console.log("hello fun");   
}

console.log(typeof myfun);  // function
console.log(typeof heros);  // object


// ____________________________________________________________________


// Stack (Primitive) , Heap (Non-Primitive)

let myStackName = "ThisisAStack"

let anotherStack = myStackName

anotherStack = "AnotherStack"

console.log(myStackName); // ThisisAStack
console.log(anotherStack); // AnotherStack

let userOne = {
    email:"user@google.com",
    upi:"user@ybkl"
}

let userTwo = userOne;

userTwo.email = "tom@google.com"

console.log(userOne.email); // tom@google.com
console.log(userTwo.email); // tom@google.com



