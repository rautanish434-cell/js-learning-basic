// Syntax of map() method

// The map() return new array

// Array.map((element, index, array) => {
//     return newValue;
// })

// const numbers = [1, 2, 3, 4, 5];

// const doubleNumbers = numbers.map((num) => {
//     return num * 2;
// })
// console.log(doubleNumbers);
// console.log(numbers);

// const numbers = [2, 3, 4, 5, 6];
// const squareNumber = numbers.map((num) => {
//     return num * num;
// })
// console.log(squareNumber);


// const numbers = [5, 10, 15, 20];
// const doubleNumbers = numbers.map(number => number * 2);
// console.log(doubleNumbers);


// const numbers = [10, 20, 30, 40];
// const add = numbers.map(number => number + 10);
// console.log(add);

// const numbers = [10, 20, 30, 40];
// const newArray = numbers.map((number, index) => {
//     return `${index} : ${number}`
// })
// console.log(newArray);


const students = [
    {name: "Anish", marks: 80},
    {name: "Ram", marks: 70},
    {name: "Hari", marks: 90},
    {name: "Sita", marks: 85}
];

// const name = students.map((student)  => {
//     return student.name;
// })
// console.log(name);

// const name = students.map(student => student.name);
// console.log(name);

// const marks = students.map(student => student.marks);
// console.log(marks);