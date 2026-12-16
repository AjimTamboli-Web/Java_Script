 // object de-structuring 

const course = {
    name:"full stack developer",
    fee:2343234,
    courseInstructor:"James wyatt",
    isLive:true 
}

//const teacher = course.courseInstructor; - instead of using this long name always you can make your own name for that value using de-structure
// console.log(teacher); // james wyatt

const {courseInstructor:teacher} = course; // de-structuring - mostly use in react
console.log(teacher); // james wyatt


// API call - you get two types of object return 1. object {} 2. array of object [{},{}]
// JSON - javascript object notation

// in JSON - return direct object
// {
//     "id":123,
//     "name":"Jackee john",
//     "isLoggedIn":true,
//     "joinDate":"12.31.2023"
// }

// return object in array
// [
//     {
//     "id":32,
//     "rollName":23423
//     },
//  {
//     "id":54,
//     "rollName":4323423
//  },
//  {
//     "id":432,
//     "rollName":23223
//  }
// ]