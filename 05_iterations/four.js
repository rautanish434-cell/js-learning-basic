const myObject = {
    js: 'jsvascript',
    cpp: "C++",
    rb: "ruby",
    swift: "swift by apple"
};

for (const key in myObject) {
    // console.log(`${key} shortcut is for ${myObject[key]}`);
}

const programming = ["js", "rb", "py", "cpp"];

for (const key in programming) {
    // console.log(programming[key]);   
}


//  const map = new Map();
//  map.set('NEP', "Nepal");
//  map.set('USA', "United States of America");
//  map.set('Fr', "France");
//  map.set('NEP', "Nepal");

//  for (const key in map) {
//     console.log(key);
//  }

