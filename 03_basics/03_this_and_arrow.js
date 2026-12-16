// how refer current context -> using this keyword
// this only work in object not in function
const user = {
    username:"tammm",
    price:9999,
    
    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this);  // current context
        
    }
}

// user.welcomeMessage();
// user.username = "jerry"    // context change means value change
// user.welcomeMessage();

console.log(this); // {}    if you print in chrome console you get windows current object

function job(){
    let gotit = "applying"
    // console.log(this);  // if you print in function you get multiple functions and object that working 
   console.log(this.gotit); // undefined , that's why we dont use this in functions
    
}
job();

// Arrow functions
const chai = () => {
    let userlastName = "fernandez"
    console.log(this.userlastName);
}
// this keyward doesn't work in function and arrow function
chai();

// basic arrow function , explicit return
const addTwo = (num1,num2) => {
    return num1 + num2;
}

// implicit return arrow function , you don't have to write return keyword 
// const addThree = (a,b,c) => a + b + c;
const addThree = (a,b,c) => (a + b + c);
const objreturn = () => ({isLive: true})

console.log(addTwo(3,3));
console.log(addThree(5,5,5));
console.log(objreturn());    // return object 

 
// if you use { } then you have to write return , if you use ( ) doesn't need to write return keyword


