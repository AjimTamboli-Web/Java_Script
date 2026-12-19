
//  <, >, <=, >=. ==. ===, !==

const userLoggedIn = true;
const temp = 12;

if(userLoggedIn){
    console.log(`user is logged in`);
}

 
if(temp === 20){   // strictly checking
    console.log(`temperature is 20`);
}
else if(temp > 20){
    console.log(`temp is greater then 20`);
}
else{
    console.log(`temp is less than 20`);
}


//  &&, ||, !
const isLogin = true;
const debitCard = true;
const loggedFromEmail = false;
const loggedFromGoogle = true;

if(isLogin && debitCard && 2==2){    // check all condition
    console.log(`allow to buy courses`);
}

if(loggedFromEmail || loggedFromGoogle){
    console.log(`User Logged in`);
}