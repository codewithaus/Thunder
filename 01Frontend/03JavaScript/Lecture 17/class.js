// const obj1 = {
//     name: "Mohan",
//     age: 20,
//     city: "Bhelapur"
// }

// const obj2 = {
//     name: "Sohan",
//     age: 30,
//     city: "Dholakpur"
// }

// const obj3 = {
//     name: "Rohan",
//     age: 40,
//     city: "Kotdwar"
// }
// These all are time consuming



class Details{
    constructor(name,age,city){
        this.naam = name;
        this.Umar = age;
        this.Sehar = city;
    }

    increase(){
        this.Umar++;
    }
};

const obj1 = new Details("Mohan",20,"Kotdwar");
const obj2 = new Details("Sohan",30,"Dwarka");
const obj3 = new Details("Rohan",40,"Dholakpur");

// console.log(obj1.naam, obj1.Umar, obj1.Sehar);
obj1.increase();
console.log(obj1);