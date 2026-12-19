// Immediately Invoked Function Expressions (IIFE)

function jack(){
    console.log(`DB Connected.`);
}
jack();
// we have pollution from global scope and there variable to removed we use iife


// if your want immediately execution we use iife
(function sparrow(){     // named iife
    console.log(`IIFE called`);
})();  // <- we have to use ; explicitly to stop running and execute next method

// arrow function with iife
( () => {             // unnamed iife
    console.log(`arrow with iife.`);
})();

// if you want to pass paramaeter or arguments to pass
((name) => {      // parameter iife
    console.log(`Db Connected to ${name}`);
})('Netflix');