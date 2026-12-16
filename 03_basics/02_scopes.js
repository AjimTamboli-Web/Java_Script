// let a = 23
// const b = 21
// var c = 89
// console.table([a,b,c]); // work here properly [23,21,89]

var c = 100; // Global scope
let a = 400; // local scope


if(true){   // Block scope
let a = 23
const b = 21
var c = 89
console.log("Inner a:", a);

}

// console.log(a);   ReferenceError: a is not defined
// console.log(b);   ReferenceError: b is not defined
// console.log(c);  // this worked here it should not be accessible here that is the problem with var scope

console.log(c); // it override the value into a block scope value
console.log("Outer a:",a);  // it doesn't override here because let has block scope


// nested functions/ or nested scopes  - 
function one(){
    const lastName = "Pattinson"

    function two(){
        const website = "Youtube"
        console.log(lastName); // checking that can we access here
    }
    // console.log(website);  // error - website is not define
    
    // two(); if you comment this one() doesn't print anything because calling lastname happen in two()
}

one();      // doesn't print anything
 // also it work same in nested if-else

//  ++++++++++++++++++++++++ Interesting ++++++++++++++++++++++++++

addOne(5)  // when i call before initialization it work absolutely fine

function addOne(num){
    return num +1;
}
// addOne(5)

addTwo(54) // when i call this it got error -  Cannot access 'addTwo' before initialization

const addTwo = function(num){
    return num + 2;
}
// addTwo(6)  

