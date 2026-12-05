// Dates

let myDate = new Date();

console.log(myDate.toDateString());
console.log(myDate.toISOString());
console.log(myDate.toJSON());
console.log(myDate.toLocaleDateString());
console.log(myDate.toLocaleString());
console.log(myDate.toLocaleTimeString());
console.log(myDate.toString());
console.log(myDate.toTimeString());

// in js month start from 0 and you can get specific format of date
let myCreatedDate = new Date(2025,5,3);   // 3/6/2025
let myCreatedDate2 = new Date(2025,5,3,6,2,99);  // 3/6/2025, 6:03:39 am
let myCreatedDate3 = new Date("12-23-2026");

console.log(myCreatedDate2.toLocaleString());

// use when you design polls who get fasts
let myTimeStamp = Date.now();

console.log(myCreatedDate); // 2025-06-02T18:30:00.000Z
console.log(myCreatedDate3.getTime());  // 1797964200000  to compare the date

console.log(Date.now()); // gave us milliseconds

// to get perticular date,time, month etc...

let myTime = new Date();
console.log(myTime.getTime());// in milliseconds

console.log(myTime.getDate());
console.log(myTime.getMonth() + 1);  // because month start from 0 like index







