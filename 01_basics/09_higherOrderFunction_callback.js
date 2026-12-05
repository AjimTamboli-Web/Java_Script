// Higher Order Functions and Callback

function add(a,b,cb){
    let result = a + b;
    cb(result);
}

add(3,5, function (val) {
    console.log(val);
});

// when you have a task which get more time to complete then you can pass them to another variable and 
//  get result later that is callback 
function adder(a,b,c,callbac){
    let result = a + b * c;

    callbac(result);
}

adder(2,3,4, (val) => {
    console.log(val);
})


// function return a another function 

function another(a,b,ano){
    let output = a + b;
    ano(output);
    return () => console.log(output);  // return a function
}

let resultFun = another(12,2, () => {   }); 
resultFun(); // call the function

