const name = "orchestration"
const repoCount = 23

// console.log(name + repoCount + "values");  // outdated

// new string interpolation concept
console.log(`hello, my name is ${name} and my repo count is ${repoCount}`);  // work with placeholder

const gameName = new String('gtavc')  // making with object and see in chrome with inspect where you see all method of string

console.log(gameName[0]);  // access with key value
console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3)); 
console.log(gameName.indexOf('v'));

const newString = gameName.substring(0,3)  // 0 inclusive and 3 exclusive
console.log(newString);

const anotherString = gameName.slice(-2,5);  // you can give -1 value to get reverse slice
console.log(anotherString);

const newStringOne = "   clark   "
console.log(newStringOne);
console.log(newStringOne.trim());  // removing only whitespace

const url = "http//localhost//where-are-you-now=32"
console.log(url.replace('-','$'));
console.log(url.split('-')); // return in array 

