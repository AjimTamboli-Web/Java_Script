//  for
const array = [0];
for(let index = 0; index < array.length; index++){
    const element = array[index];
    console.log(element);
}

for(let i = 0; i <= 10; i++){
const element = i;
    console.log(element);
}


for(let i = 0; i <= 10; i++){
    const element = i;
    if(element === 5){
        console.log(`five is the best`);
    }
    console.log(element);
}


for (let i = 0; i <= 2; i++) {
    console.log(`Outerloop ${i}`);
    
    for (let j = 0; j < array.length; j++) {
        
        console.log(`Inner loop value ${j} and inner loop ${i}`);
    }
}

const array1 = ["bart", "hero", "asldkf"]
for (let index = 0; index < array1.length; index++) {
    const element = array1[index];
    console.log(element);
       
}


// break and continue

for (let index = 0; index < array.length; index++) {
    const element = array[index];
    if(element == 5){
        console.log("five got best");
        break;
    }
}

for (let index = 0; index <= 5; index++) {
    const element = index;
    if(element == 3){
        continue;
    }
    console.log(`index ${element}`);
    
    
}