// We can write a string by using both single or double qoutes.

const name = "Anish ";  //String
const cast = 'Raut'; // String
const repoCount = 10;

// This is old way to concate the strings(it is work current but not use)
console.log(name + repoCount + "values"); 


// This is modern way to concate the strings and it is used in the curent days
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);


// String Object

const gameName = new String("Free-Fire");
console.log(gameName[0]);
// console.log(gameName__proto__);

console.log(gameName.length);
console.log(gameName.toLowerCase());
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('e'));


const newString = gameName.substring(0, 4);
console.log(newString);

const anotherString = gameName.slice(-8, 4);
console.log(anotherString);

const newStringOne = "     Manish     ";
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://anish.com/anish%20raut";
console.log(url.replace('%20', '-'));

console.log(url.includes('anish'));

console.log(gameName.split('-'));
