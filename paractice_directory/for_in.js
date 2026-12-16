// const students = {
//     name: "Ansih",
//     age: 19,
//     address: "Rupaitha"
// };
// for (const key in students) {
//     console.log(key);
// }

// const students = {
//     name: "Ansih",
//     age: 19,
//     address: "Rupaitha"
// };
// for (const key in students) {
//     console.log(key, ":", students[key]);
// }


// const furites = ["Apple", "Mango", "Banana"];

// for (const index in furites) {
//     console.log(index);
//     console.log(`${index}. ${furites[index]}`);
// }

// const student = {
//     name: "Anish",
//     age: 19,
//     sem: 5,
//     faculty: "Computer Engineering"
// };

// for (const key in student) {
//     console.log(`${key} = ${student[key]}`);
// }

// const laptop = {
//     brand: "Acer",
//     model: "Nitro v16",
//     ram: "16GB",
//     ssd: 512
// };

// for (const key in laptop) {
    // console.log(key);
    // console.log(laptop[key]);
//     console.log(`${key} : ${laptop[key]}`);
// }

// const student = {
//     name: "Suraj",
//     age: 20,
//     address: "Jnk"
// };

// let count = 0; 
// for (const key in student) {
//     count++;
// }

// console.log(`The total number of properties are: ${count}`);

// const marks = {
//     math: 65,
//     web: 70,
//     mp: 60,
//     java: 80
// };

// let total = 0; 
// for (const key in marks) {
//     total += marks[key];
// }

// console.log(`The total marks is: ${total}`);


const marks = {
    math: 65,
    web: 70,
    mp: 60,
    java: 80
};
let highestSubject = "";
let lowestSubject = "";
let highest = "-Infinity"; 
let lowest = "Infinity";
for (const key in marks) {
    if (marks[key] > highest) {
        highest = marks[key];
        highestSubject = key;
    }

    if(marks[key] < lowest) {
        lowest = marks[key];
        lowestSubject = key;
    }
}
console.log(`Highest Subject: ${highestSubject}`);

console.log(`The highest marks is: ${highest}`);

console.log(`Lowest Subject: ${lowestSubject}`);

console.log(`The lowest marks is: ${lowest}`);
