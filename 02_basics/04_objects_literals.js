// singleton - with constructor , not literals
// Object.create


const symb = Symbol("⚠️")

// Object literals - object has key-value paired
const JsUser = {
    name: "Tommy",
    "full name":"Benedect Zenky Tommy",
    age : 12,
    [symb]:"this is a symbol",     // refer a symbol and declare
    "email":"tommy@test.com",
    isLoggedIn:true,
    lastLoginDate:["monday","saturday"]
}

// you can access object in both ways
console.log(JsUser.name);
console.log(JsUser["name"]);

console.log(JsUser["email"]);
console.log(JsUser.email);

// but this type of you can't access those who key in like JsUser.ful name .
// console.log(JsUser.full name);
console.log(JsUser["full name"]);

console.log(JsUser[symb]);  // calling symbol with key

JsUser.name = "Scarlett";
// Object.freeze(JsUser);
JsUser.name = "Elena";
console.log(JsUser);   // name still is scarlett not elena cause object is freeze

JsUser.greeting = function(){
    console.log("Hello Js User");
}

JsUser.greetingTwo = function(){
    console.log(`Hello Js User ${this.name}`);   // refer the object key
}

// before run this make sure you comment the freeze() method
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
