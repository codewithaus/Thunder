// class and object

class Person{
    constructor(name,age){
        this.name = name;
        this.age = age;
        this.x = 20;
    }

    greet(){
        console.log(`Hi ${this.name}`);
    }
};


// const user1 = new Person("Rohit",20);

// console.log(user1);


console.log(Person.prototype);