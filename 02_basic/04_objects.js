// singleton Object

const tinderUser = new Object();

// const tinderUser = {
    // Non-singleton Object, caller Object Literels 
// }

tinderUser.id = "123abc";
tinderUser.name = "Anish";
tinderUser.isLoggedIn = false;
// console.log(tinderUser);

const regularUser = {
    email: "anish@gmail.com",
    fullname: {
        userfullname: {
            firstname: "Anish",
            lastname: "Raut"
        }
    }

};

// console.log(regularUser.fullname.userfullname.lastname);

const obj1 = {
    1: "a",
    2: "b"
};

const obj2 = {
    3: "a",
    4: "b"
};

const obj4 = {
    5: "a",
    6: "b"
};

// const obj3 = {
//     obj1,
//     obj2
// };
// const obj3 = Object.assign({}, obj1, obj2, obj4);
const obj3 = {...obj1, ...obj2, ...obj4};
// console.log(obj3);

const users = [
    {
        id: 1,
        email: "a@gmail.com"
    },
        {
        id: 2,
        email: "b@gmail.com"
    },
        {
        id: 3,
        email: "c@gmail.com"
    },
];

users[1].email;

// console.log(tinderUser);

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedIn'));

const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "Anish"
};

// course.courseInstructor;

// const {courseInstructor: instructor} = course;
// console.log(instructor);

// const {coursename: Cname} = course;
// console.log(Cname);

