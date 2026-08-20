// let fruit1 = "mango"

let fruits = ["banana" , "mango" , "strawberry" ,"orange" ,"peach" ,"pineapple"];

let students = 
[
    ["saad" , 18 , true, ["pakistan" ,"karachi" ,"central" ,78550,["banana" ,"orange" , "mango"]]],
    ["bashar" , 18 , true],
    ["hasan" ,21 ,true]
]

students.push(["okasha" , 20 , true]);

students[1].unshift("student")

console.log(students)


    
console.log(fruits.includes("mango"))
console.log(fruits.indexOf("orange"));

// fruits.push("kiwi"); //adds element in the last
// fruits.pop() //removes the last element
// fruits.unshift("uzair"); // add element in the first
// fruits.shift(); // removes elements in the last
// fruits.splice(2,0,"grapes")
// console.log(fruits);
// // console.log(fruits.sort())
// console.log(fruits.reverse())
// for(let i = 0; i <= fruits.length-1; i++)
// {
//     console.log(fruits[i]);
// }

// fruits.forEach(i => {
//     console.log(i);
// });

// for (const i of fruits) {
//     console.log(i)
// }

// console.log(students[0][3][4][1])
// students[0][1] = 21;
// console.log(students[1].length)

// console.log(fruits);