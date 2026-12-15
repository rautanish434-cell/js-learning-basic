// Immediately Invoked Function Expressions 


(function chai() {
    // named IIFE
    console.log(`DB CONNECTED`);
})();

( (name) => {
    // Arrow IIFE
    console.log(`DB CONNECTED TWO ${name}`);
})(`Anish`)

// Lecture 25 completed