// Arrays high order functions

// foreach, map, 

const all_heros = ["batman","superman","iron man", "flash", "thor","black widow"];

function print(f){
    console.log(f);
}

all_heros.forEach(print)  // accept a callback function and get array element one by one

all_heros.forEach((val) => console.log(val));  // using arrow function 
// ________________________________________________________________

const num = [2,4,7,8,21,8,68];

function double(n){
    return (n * 2);
}

const arr = num.forEach(double); // for each doen't return anything
const arr2 = num.map(double);   // map return anything 
console.log(arr); // undefined
console.log(arr2);
// __________________________________________________________________________

let ans = num.find((no) => no === 4); // search no that present in array and return if not return undefined  
console.log(ans);

let ans2 = num.findIndex((no) => no === 7); // return index number if not return -1
console.log(ans2);
console.log(num[ans2]);

// ____________________________________________________________________________________

const arr3 = [9,8,7,6,5,4,3,2,11];

const fil = arr3.filter((n) => n % 2 == 0);  // when you want only even no and it get callback function
console.log(fil); 

// ______________________________________________________________________________________________

const num2 = [3,4,5,[1,6,8,[7,8],32,6],8,9,1];

const num3 = num2.flat(3); // if you know depth you can give other wise Infinity also work
// const num3 = num2.flat(Infinity);
console.log(num3);

