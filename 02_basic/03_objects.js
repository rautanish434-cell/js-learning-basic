// Object deceleration


// singleton
    // Object.create

//object literals deceleration

const mySymbol = Symbol("key1");

const jsUser = {
    name: "Anish",
    "full name": "Anish Raut",
    [mySymbol]: "myKey1",
    age: 19,
    location: "KTM",
    email: "Anish@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Tuesday", "Saturday"]
};

// Accessing objects 
// console.log(jsUser.email);
// console.log(jsUser["email"]);
// console.log(jsUser["full name"]);
// console.log(jsUser[mySymbol]);
// console.log(typeof jsUser[mySymbol]);


jsUser.email = "Manish@google.com";
// Object.freeze(jsUser);
jsUser.email = "Manish@chatgpt.com";
console.log(jsUser);

jsUser.greeting = function() {
    console.log("Hello World");
}

jsUser.greeting2 = function() {
    console.log(`Hello World ${this.name}`);
}

console.log(jsUser.greeting());
console.log(jsUser.greeting2());