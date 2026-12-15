// Primitive 
// 7 - types : String, Number, Boolean, Null, Undefined, Sumbol, BigInt

const score = 100;
const scoreValue = 10.3;
const isLoggedIn = false;
const outsideTemp = null;
let userEmail; //undefined

const id = Symbol('123');
const anotherId = Symbol('123');
console.log(id === anotherId); // false

const bigNumber = 123642141234243241n;



// Non-Primitive / Reference
//Array, Objects, Functions

const heros = ["Virat", "Tiger", "Hirtik"]  //Array

let myObj ={
    name: "Anish",   //Object
    age: 19,
}

//Function
const myFunction = function(){
    console.log("Hello World");
}


// +++++++++++++++++++++++++++++++++++ Memory ++++++++++++++++++

//Stack (Primitive), (copy), Heap (Non-Primitive), (Reference)

let myYoutubeName = "anishraut.com";

let anotherName = myYoutubeName;
anotherName = "chaiaurcode";

console.log(myYoutubeName);
console.log(anotherName);

let userOne = {
    email: "abc@.com",
    esewaId: 989238
};

let userTwo = userOne;

userTwo.email = "ghi@.com";

console.log(userOne.email);
console.log(userTwo.email);