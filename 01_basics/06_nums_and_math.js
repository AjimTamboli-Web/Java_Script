const score = 400; // automatically detect it is a number   400

const balance = new Number(2889);  // explicitly define a Number with properties    [Number: 2889]
console.log(score);
console.log(balance);

console.log(balance.toString().length); // to convert into string and give length
console.log(balance.toFixed(2));     // with decimal .

const otherNumber = 123.244
console.log(otherNumber.toPrecision(3));  // precise value with focus how many digits and roundup

const hundres = 1000000
console.log(hundres.toLocaleString());  // value with , in indian values

// --------------------- Maths -------------------------------

console.log('_______________ Maths ________________');

console.log(Math);
console.log(Math.abs(-3));  // absolute value only -ve values change into +ve 
console.log(Math.round(5.3));  // roundup value
console.log(Math.ceil(5.3)); 
console.log(Math.floor(5.3));
console.log(Math.max(3,5,8,1,3));
console.log(Math.min(5,1,4,8,5));

console.log(Math.random());   // always give us between 0 and 1 values
console.log(Math.random() * 10); // to shift one decimal left
console.log((Math.random()*10) + 1 ); // to avoid getting 0 value it always shows greater than 0.

// formula 
const min = 10
const max = 30
// if i want greater value than min
console.log(Math.floor(Math.random() * (max - min + 1)) + min);





