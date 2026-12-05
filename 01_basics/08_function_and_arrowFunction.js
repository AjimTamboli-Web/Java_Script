// Function keyword


function add(){
    console.log(`we are in a function to call this.`)
}

add();


function addi(a,b){
  console.log(`two no of variable addition is `, a + b);
}

addi(5,4);

function multi(c,b){
    return c * b;
}

let mu = multi(2,5);
console.log(`multiplication with return function is ${mu}`);

// unlimited arguments accept
function agr(){
   let add = 0;
    for(let i =0 ; i< arguments.length;i++){
        add = add + arguments[i];
  }
  return add;
}

let alls = agr(2,3,56,3,7);
console.log(`total arguments passes addition is ${alls}`);

function spredOperator(...numbers){
    let mul = 1;
    for(let i =0; i<numbers.length;i++){
        mul = mul * numbers[i];
    }
    return mul;
}

let sp = spredOperator(2,2,2,2);
console.log(`multiplication of spread operator passing values ${sp}`);


// Arrow Functions

// 1. Syntax
const syHello = () => {
    console.log('hello function');
    
};

syHello();

// with parameter
const add3 = (a, b) => {
    return a + b;
};

console.log(add3(2,4));

// if your function doesn't have body and one single return statement
const addV2 = (a,b) => a + b;

console.log(addV2(5,5));

// 2.'arguments' keyword  - won't work in arrow functions
// const addNumbers = () => {
//     console.log(arguments);
// }
// addNumbers(3,5,7);   insead of this you can use spread operator
 
const aadnumbers = (...spr) => {
    console.log(spr);
}
aadnumbers(2,4,6,99);  // return in array

// 3. Hoisting - is possible in normal function but not in arrow function

// hoistinge();  -  Cannot access 'hoistinge' before initialization

const hoistinge = () => {
    console.log('here is from function with hoising...');
}

hoistinge();


// 4. This Keyword - simple function call in code block this

const obj = {
    value : 232,
    myFunction: function () {
        console.log(this);
    },
};

obj.myFunction(); // behave weirdly 