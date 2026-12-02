const accountId = 23432423
let accountName = "Tommy"       // local scope
var email = "toom@google.com"   // global scope
acountType = "saving"        // it automatically declare this variable but not recommended

let releaseDate;    // undefine

console.log(accountId)

// accountId = 32342 you can't change const variable values once you declare, not allowed

/*

Prefer not to use var 
because of issue in block scope and functional scope 

*/

console.table([accountId,accountName,email, acountType, releaseDate])     // if you want to print all varible once instead of single console.log use table
 

/*

in other language DataType are varName = value; it is Strongly Typed language but in JS it is loos type can be chaged anytime

*/

let age = 23;

age = "tom";

console.log(age);


// Global scope

{
    var names = "Scarlett"
}

   names = "Johnsson"

   console.log(names);  // first actually we should don't have access names varible outside the block scope 
                            // and second value can not be changed
   
// local scope 

{
    let ages = 45
}

ages = 23    // it does not have access in the scope variable it treat outside new variable

console.log(ages);


//   var | let  | const

/*

var -> global
    - you can re-assign values    
    - access anywhere 

let -> local
    - you can re-assign values  
    - access only in the own block

const -> local
      - can not re-assign values
      - access only in the own block    

*/