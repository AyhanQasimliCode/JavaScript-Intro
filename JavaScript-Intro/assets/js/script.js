// var, let, const

// var name = "Aslan";
// var name = "Ilkin";
// var surname = "Memmedzade";
// var age = 20;

// let name = "Saiq";
// let surname = "Mahmudov";
// let age = 19;
// age = 20;

// const email = "test@gmail.com";

// let a = undefined;
// console.log(a);

// let names = ["Mehemmed", "Gulare", "Xezer"];

// for (let i = 0; i < names.length; i++) {
//     console.log(names[i]);
// }

// console.log(`Name:${name}, Surname:${surname}, Age:${age}`);

let person1 = {
    name: "Ismayil",
    surname: "Qafarli",
    age: 17,
    address: "Xirdalan",
    phoneNumbers: [887, 111111, 888],
};

let person2 = {
    name: "Gulare",
    surname: "Abasova",
    age: 19,
    address: "Yasamal",
    phoneNumbers: [666, 111111, 333],
};

let person3 = {
    name: "Xezer",
    surname: "Nabataliyev",
    age: 18,
    address: "Suraxani",
    phoneNumbers: [555555, 111111, 888],
};

let persons = [person1, person2, person3];

// for (let i = 0; i < persons.length; i++) {
//     for (let j = 0; j < persons[i].phoneNumbers.length; j++) {
//         console.log(persons[i].phoneNumbers);
//     }
// }

// for (let i = 0; i < persons.length; i++) {
//     if (persons[i].address = "Yasamal") {
//         console.log(persons[i]);
//     }
// }

// let isMarried = false;

// if (isMarried) {
//     console.log("Evlidir");
// } else {
//     console.log("Hele kefdedi");
// }

let num1 = 4;

if (num1 % 2 == 0) {
    console.log("Cutdur");
} else {
    console.log("Tekdir");
}

// let result = num1 % 2 == 0 ? "Cutdur" : "Tekdir";

// console.log(result);

// let result = num1 % 2 == 0;

// let surname = null;

// let result = surname ?? "Yazmaq yadindan cixib";

// console.log(result);

// let obj1 = {
//     name: "Filankesov",
// };

// let obj2 = obj1;
// obj2.name = "Testov";

let ages = [1, 2, 3];

let ages2 = ages;
ages2[1] = 15;

console.log(ages);