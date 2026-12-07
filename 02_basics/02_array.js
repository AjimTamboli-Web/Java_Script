// Array functions

// concat, ... (spread), toSorted, Array.isArray, Array.from, Array.of

const marvel = ["iron man", "spiderman", "thor", "loki", "black widow"];
const dc = ["batman","black adam", "flash", "shazam"];

// marvel.push(dc);  // take dc array as a element

// console.log(marvel); 
// console.log(marvel[5]); // array act as a element get through index
// console.log(marvel[5][1]);

const all_heros = marvel.concat(dc); // there is limit only one array concat that's why we use spread operator
console.log(all_heros);

const x_men = ["wolverine","deadpool","cyclope","magnito"]

const all_new_heros = [...marvel,...dc,...x_men]; // in spread we can use multiple array or values
console.log(all_new_heros);

const sorted_arr = all_new_heros.toSorted();
console.log(sorted_arr);

const variable = "Mystic falls";
console.log(Array.isArray(variable));  // false
console.log(Array.from(variable));  // convert into array

// when you have multiple variables, array or anything and you want to convert into array

let score1 = 323;
let score2 = 134;
let score3 = 890;

let all_score = Array.of(score1,score2,score3);
console.log(all_score);


