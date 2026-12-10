console.log("Start");

async function GitHub() {
    const response = await fetch("https://api.github.com/users?per_page=20");
    const data = await response.json();
    console.log(data);
}

GitHub();
// UI code

// const jsObject = {
//     name:"Kishan",
//     age:"17",
//     logIn:true,
// }

// const jSon = `{
//     "name":"Kishan",
//     "age":20,
//     "logIn":true,
//     "arr":[20,7,30,55]
// }`

// string, number, boolean, null, object, array`

// const jsObject = {
//     name: "Kishan",
//     age: 17
// }

// // jsObject --> JSON
// const a = JSON.stringify(jsObject);

// // JSON --> jsObject
// const b = JSON.parse(a);

// console.log(b);
// console.log(typeof a);
// console.log(typeof b);

console.log("End");