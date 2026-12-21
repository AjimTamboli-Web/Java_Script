// for of

const arr = [1,2,3,4,5,6];
for (const element of arr) {
    console.log(`This is a for of loop ${element}`);
}

const str = "geetings of heloo";

for(const sr of str){
    console.log(`each char is ${sr}`);
}

// Maps - it is not iterable so we can't use directly for in or doen't possible iteration

const maps = new Map();
maps.set('IND',"India");
maps.set('Fr',"France");
maps.set('AUS',"Australia");
maps.set('ENG',"England");

// for( const key of maps){
//     console.log(key);
// }

for(const [key,value] of maps){  // here you destructure the array
    console.log(key + ':' + value);
}

const myObj = {
    'game1':"NFS",
    'game2':"COD",
    'game3':"POP"
}

// for(const [key,val] of myObj){    // error - object is not iterable
//     console.log(key + ':' + val);
// }

// to solve the error using for in

for(const key in myObj){
    console.log(key + ":" + myObj[key]);
}

// for in will work in array -> yes

const programming = ['js','java','ruby','c','c++'];

for(const key in programming){
    // console.log(key); // we get only index
    console.log(programming[key]); // we get value
}

