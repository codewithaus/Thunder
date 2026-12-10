const obj1 = {
    name: "kishan",
    age: 18,
    city: "Guwahati",
    greet: function(){
        console.log(`Hello ${this.name}`);
    }
}

const obj2 = {
    balance: 20
}

const obj3 = {
    balance: 20
}

obj2.__proto__ = obj1;
// console.log(obj2.hasOwnProperty('name'),obj2.name);
// console.log(obj1.hasOwnProperty('name'),obj1.name);

// console.log(obj2.__proto__.__proto__);
// console.log(obj3.__proto__);