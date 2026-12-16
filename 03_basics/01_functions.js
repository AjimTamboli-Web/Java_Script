// simple calling a function

function sayMyName(){
    console.log("Jackob");
    console.log("Jackob");
    console.log("Jackob");
    console.log("Jackob");
    console.log("Jackob");
    console.log("Jackob");
}

sayMyName(); // calling function with ()

// function with parameters
function addNumberTwo(number1,number2){
    console.log(number1 + number2);
}

addNumberTwo(23,"a"); // passing arguments
addNumberTwo(23,null);


// function with return value
function addTwoNumber(number1,number2){
    // let result = number1 + number2;
    // return result;
    return number1 + number2; // it also work 
    // console.log("ffassdf");  after result doen't print anything dead code or never reach
}

const ad = addTwoNumber(3,2); // return that's why we have to store in another variable to op
 console.log("result: " ,ad);
 

// return using string interpolation ` `
 function loginUserMessage(username){
    return `${username} just logged in.`
 }

 console.log(loginUserMessage()); // when you doen't pass anything it's return undefined

 console.log(loginUserMessage("York"));


 // when you doen't know how many parameter comes in your function -> use rest operation
 function calculateCartPrice(...num1){
    return num1;
 }

 console.log(calculateCartPrice(12,23,54,6));
 
 // function who pass the object as a parameter 
 const user = {
    username:"jennifer",
    price: 323
 }

 function handleObject(myobj){   // you pass only object work here and it fetch dynamically
    console.log(`username is ${myobj.username} and price is ${myobj.price}`); // you have to assume that field name should be same
 }

//  handleObject(user);
handleObject({       // you can directly pass the object 
    username:"Xavier",
    price: 2322
})

// you can also pass the array
const myNewArray = [332,3234,56,756];

function returnSecondValue(arr){
    return arr[1];
}
// console.log(returnSecondValue(myNewArray));

console.log(returnSecondValue([32,654,235,7]));  // you can directly pass the array
 