const person = {
    // key:"value",
    name : "uzair",
    age : 20,
    present : true,
    address:{
        country:"pakistan",
        city:"karachi",
        area:"north"
    }
}

// console.log(person["name"])

person["name"] = "saad";
person.name = "bashar";
// person.address = ["pakistan" , "karachi" , "north"];
console.log(person.name , person.age , person.present , person.address.country)