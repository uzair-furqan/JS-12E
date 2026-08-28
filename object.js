// const person = {
//     name:"uzair", //key-value pair , key ko hum property bhi keh sktay
//     age:20,
//     address:{
//         city:"karachi",
//         country:"pakistan",
//         area : "5-D"
//     },
//  // object ke andar ke functions ko methods bolte hain
//     greet : function (message) {
//         console.log(message + this.name);
//       }
// }

// person.name = "saad";
// person.greet("welcome ! ")
   
// // person.fruits = ["mango" , "grapes","strawberry"];
// // console.log(person.name)
// // console.log(person.address.area)
// // console.log(person.fruits[2])
// // console.log(Object.entries(person))


let students = [
    {
        name : "saad",
        age : 20,
        address : {
            city : "karachi",
            country : "pakistan",
        }
    }
    ,
    {
        name : "bashar",
        age : 21,
        address : {
            city : "karachi",
            country : "pakistan",
        } 
    }
    ,
    {
        name : "hasan",
        age : 21,
        address : {
            city : "karachi",
            country : "pakistan",
        } 
    }
    ,
    {
        name : "okasha",
        age : 22,
        address : {
            city : "karachi",
            country : "pakistan",
        } 
    }
    ,
    {
        name : "muneeba",
        age : 22,
        address : {
            city : "karachi",
            country : "pakistan",
        } 
    }
]

console.log(students[4].address.country)