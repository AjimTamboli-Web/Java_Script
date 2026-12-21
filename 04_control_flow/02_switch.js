//  one value check multiple condition using switch

const month = 3;

switch(month){
    case 1: 
        console.log(`January`);
        break;
    case 2: 
        console.log(`Feb`);
        break;
    case 3: 
        console.log(`March`);
        break;
    case 4: 
        console.log(`April`);
        break;
    default:
        console.log(`default case match`);
        break;
    }

    const months = "march";  // if you searching using text 

switch(months){
    case "jan": 
        console.log(`January`);
        break;
    case "feb": 
        console.log(`Feb`);
        break;
    case "march": 
        console.log(`March`);
        break;
    case "march": 
        console.log(`April`);
        break;
    default:
        console.log(`default case match`);
        break;
    }