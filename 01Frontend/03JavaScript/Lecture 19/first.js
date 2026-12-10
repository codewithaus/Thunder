// globalThis: It points to the global object of that environment
// window: It is global object in browser(chrome)
// global: It is global ogject in nodeJS environment
// console.log(globalThis);

// "use strict"

// let d = 10

// console.log(d);

// function add(num1,num2){
//     return (num1+num2);
// }

// console.log(add(4,3));


// Non strict mode and strict mode:
// chrome: this keyword points to global object(window)
// nodejs: this keyword points to empty object
// inside a method in a object this keyword will point to the object who invoked that -> true for both strict and non strict


// Non strict mode: Both nodeJS and Window inside a function this will pint to global object
// Stict mode: Both in nodeJs and window inside s function this will point to undefined

// "use strict"
// console.log(this);




// const user1 = {
//     name: "kishan",
//     age: 10,
//     greet: function(){
//         console.log(this)
//     }
// }

// const user2 = {
//     name: "mohit",
//     age: 20,
//     greet: function(){
//         console.log(this)
//     }
// }

// this == user1
// user2.greet();

'use strict'

function greet(){
    console.log(this);
}

greet();