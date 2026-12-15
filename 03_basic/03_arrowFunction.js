const user = {
    username: "Anish",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome to website`);
        console.log(this);
        
    }
}

// user.welcomeMessage();
// user.username = "Manish";
// user.welcomeMessage();

// console.log(this);

// function coeffe() {
//     let username = "Anish";
//     console.log(this.username);
// }
// coeffe();

// const coeffe = function() {
//     let username = "Anish";
//     console.log(this.username);
// }
// coeffe();

const coeffe = () => {
    let username = "Anish";
    // console.log(this);
}
// coeffe();

// () => {} - this is the syntax of the arrow function and we and store the arrow function in a variable like normal function.

// const addTwo = (num1, num2) => {
//     return num1 + num2;
// }

// console.log(addTwo(10, 8));

// const addTwo = (num1, num2) =>  num1 + num2;
// const addTwo = (num1, num2) =>  ( num1 + num2 );
const addTwo = (num1, num2) =>  ( {username: "Anish"} );
console.log(addTwo(10, 8));