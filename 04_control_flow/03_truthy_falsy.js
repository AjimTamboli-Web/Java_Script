// truthy & falsey -> 

// const userEmail = "hh@gogra.com";  if you assign value it's truthy
const userEmail = "";   // if you assign empty it's a falsy value


if(userEmail){  // thruthy falsy doen't need boolean value
    console.log(`user got email`);
}
else{
    console.log(`Don't have email`);
}

// falsy values
// false, 0, -0, BigInt 0n, "", null, undefined, NaN -> all are falsy value and remaining is truthy value

// truthy values -> everything except the falsy
// "0", 'false', " ", [], {}, function(){} -> empty function
 

// to check the array or object it is truthy or falsy is 

const myArr = []
if(myArr.length === 0){
    console.log(`Array is Empty`);
}


const emptyObj = {}
if(Object.keys(emptyObj).length === 0){
    console.log("object is empty");
}

// Nullish Coalescing Operator (??) : null undefined     --> it is basically out fallback 

let val1;  // first value will be assign

// val1 = 5 ?? 10;  => 5
// val1 = null ?? 10; => 10 
// val1 = undefined ?? 15; => 15
// val1 = null ?? 12 ?? 54   => first value will be assign

console.log(val1);    // we use ?? for when you don't know what value comes or not or two values comes

// Ternary Operator

// condition ? true : false

const iceTeaprice = 32;

iceTeaprice>= 20 ? console.log(`less than 20`) : console.log(`more than 80`);

