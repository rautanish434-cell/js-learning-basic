// const furites = ["Mango", "Apple", "Banana", "Orange", "Puppya"];

// for (const furit of furites) {
//     console.log(furit);
// }

// const numbers = [10, 20, 30, 40, 50];
// for (const number of numbers) {
//     console.log(number);
// }


// const numbers = [2, 4, 6, 8];
// for (const number of numbers) {
//     console.log(number * 3);
// }

// let string = "JAVASCRIPT";
// for (const character of string) {
//     console.log(character);
// }

// const numbers = [10, 20, 30, 40, 50];
// let sum = 0; 
// for (const number of numbers) {
//     sum = sum + number;
// }
// console.log(sum);

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// for (const number of numbers) {
//     if(number % 2 == 0) {
//         console.log(`Even number: ${number}`);
//     } else {
//         console.log(`Odd number: ${number}`);
//     }
// }

// const numbers = [25, 10, 80, 45, 60];
// let large_number = numbers[0];
// for (const number of numbers) {
//     if (large_number < number) {
//         large_number = number;
//     }
// }
// console.log(large_number);

// const numbers = [80, 75, 90, 85, 70];
// let sum = 0;
// let average;
// for (const number of numbers) {
//     sum += number;
// }
// average = sum / numbers.length;
// console.log(`The average marks is: ${average}`);


// const numbers = [1, 2, 3, 4, 5, 6];
// console.log(numbers.length);

// const names = ["Manish", "Rajesh", "Radhika", "Anish"];
// let found = false;

// for (const name of names) {
//     if (name === "Anish") {
//         found = true;
//         break;
//     }
// }

// if (found) {
//     console.log("Anish Found!"); 
// } else {
//     console.log("Anish not Found!");  
// }

// const string = "ANISH";
// let reverse = "";
// for (const character of string) {
//     reverse = character + reverse
// }
// console.log(reverse);


// const word = "Javascript";
// let count = 0;
// for (const letter of word) {
//     if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
//         count++;
//     }
// }

// console.log(`Total vowels: ${count}`);

// const prices = [100, 200, 150, 300, 250];
// let total_price = 0;
// for (const price of prices) {
//     total_price += price;
// }
// console.log(`The total price is: ${total_price}`);

// const marks = [45, 80, 35, 90, 60, 25, 75];
// let pass = 0;
// let faile = 0;
// let total_marks = 0;
// for (const mark of marks) {
//     console.log(`The all marks are: ${mark}`);

//     if (mark === 40 || mark > 40) {
//         pass++;
//     } else {
//         faile++;
//     } 
//     total_marks += mark;
// }

// console.log(`The number of student who passed the exam: ${pass}`);
// console.log(`The number of student who failed the exam: ${faile}`);
// console.log(`The total marks are: ${total_marks}`);

const marks = [65, 75, 45, 80, 90];

let average_marks;
let sum = 0;
let highest_marks = marks[0];
let lowest_mark = marks[0];

for (const mark of marks) {
    sum = sum + mark;
    if (mark > highest_marks) {
        highest_marks = mark;
    } 
    if (mark < lowest_mark) {
        lowest_mark = mark;
    }
}
average_marks = sum / marks.length;

console.log(`The average marke is: ${average_marks}`);
console.log(`The highes mark is: ${highest_marks}`);
console.log(`The lowest mark is: ${lowest_mark}`);
