function sayMyName() {
  console.log("A");
  console.log("N");
  console.log("I");
  console.log("S");
  console.log("H");
}

// sayMyName();

// function sum(number1, number2) {
//     console.log(number1 + number2);
// }

function sum(number1, number2) {
    // let result = number1 + number2;
    return number1 + number2;
}

// const result = sum(1, 2);
// console.log(result);

function loginUserMessage(username = "Manish") {
    if(username === undefined) {
        console.log("Please enter a user name");
        return
    }
    return `${username} just logged in`;
}

// const username = loginUserMessage();
// console.log(username);

function calculateCartPrice(val1, val2,...num1) {
    return num1;
}

// console.log(calculateCartPrice(200, 400, 500, 2000));

const user = {
    username: "Ansih",
    price: 199
};

function handleObject(anyobject) {
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
}

// handleObject(user);
handleObject({
    username: "Anish",
    price: 399
});

const myNewArray = [200, 400, 100, 600];

function returnSecondValue(getArray) {
    return getArray[3];
}

// const result = returnSecondValue(myNewArray);
console.log(returnSecondValue([1, 2, 3, 4]));