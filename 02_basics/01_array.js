// Array  - in javaScript array is heterogeneous, and it's resizable

// lenth(), push(), pop(), indexOf(),  includes()

const arr1 = ["john","jane","lerry","catelin"];
console.log(arr1);
console.log(arr1.length); // give total length of the array
console.log(arr1[3]);  // access through index number
arr1[2] = "daemon"; // change the value or update the value
console.log(arr1);
// arr1 = [1,23,43,54];  // can't change array (reassign array)
console.log(arr1);

const students = ["jack","abraham","lucifer","mike","elena"];
students.push("Alan");  // add value in array
students.push("boolean")  // Last in
console.log(students);

students.pop();    // First out  - delete value in the array
console.log(students);

console.log(students.indexOf("lucifer")); // get value's index in array
console.log(students.includes("jack"));   // true
// _________________________________________________________________________________

// unshift(), shift()

console.log(typeof students);  // object

students.unshift("Billll"); // First in - add a value in start (all shift value right side)
console.log(students);
students.shift();  // First out - delete value 
console.log(students);

console.log("*******************************************************");

// _________________________________________________________________________

// concat(), shallow copy, join(), slice(), splice()

const arr2 = ["daren","michel","nikoles","Klaus"];
const arr3 = [23,43,76,2,12];
console.log(arr2);
console.log(arr3);

const arr4 = arr2.concat(arr3);
console.log(arr4);

const arr5 = arr2;  // shallow copy (share same reference)  original can change
// arr5.pop();
// console.log(arr5);
// console.log(arr2);

const arr6 = arr5.join();   // convert into a string and return a array
console.log(typeof arr6);
console.log(arr6);

console.log("A ", arr5);

const myArr = arr5.slice(1,3); // first inclusive - last exclusive and doesn't modify original array
console.log(myArr);

console.log("B", arr5);

const myArr2 = arr5.splice(1,3); // first and last inclusive and modified original array
console.log(myArr2);

console.log("C", arr5);




