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


class Customer extends Person{
    constructor(name,age,balance,city){
        super(name,age);
        this.balance = balance;
        this.city = city;
    }
};


const c1 = new Customer("Kishan", 17, 420, "Guwahati");
// console.log(c1);
console.log(Customer);