// const tinderUser = new Object();   // this is singleton

const tinderUser = {}   // this is literals

tinderUser.id = "ab123"
tinderUser.name = "Harwald"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email:"jj@email.com",
    fullname: {
        userfullname: {
            firstname: "jerry",
            lastname: "fernando"
        }
    }
}

// console.log(regularUser);
// console.log(regularUser.fullname );
console.log(regularUser.fullname.userfullname);

// combine two or more object

const obj1 = {1:"a",2:"b"}
const obj2 = {3:"c",4:"d",5:"e"}

// const mergeObject = {obj1,obj2}  arraymatic problem 
const mergeObject = Object.assign({},obj1,obj2)  // merge objects into one and it syntax is target and source as a work
const mergeObject2 = {...obj1,...obj2}  // you can merge using spread operator
console.log(mergeObject);
console.log(mergeObject2);


const users = [
    {
        id:1,
        email:"hh@gamil.com"
    },
    {
        id:2,
        email:"srl@googl.com"
    }
]

console.log( users[1].email);  // you can access array of object like real word database return this type data 

console.log(tinderUser);

console.log(Object.keys(tinderUser)); // get objects all keys and return in array
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser)); // every objects key-value into a per array convert

// checking this value is present in your object
console.log(tinderUser.hasOwnProperty('isLoggedIn'));







