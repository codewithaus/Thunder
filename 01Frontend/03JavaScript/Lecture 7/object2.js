const customer = {
    name: "Kishan",
    age: 10,
    value: 90,
    city: "Guwahati",
    address: {
        city: "Guwahati",
        pincode: 8957499
    }
};


for(const key in customer)
{
    console.log(key);
}


// const {age: ageName, value: valueName} = customer;
// console.log(age,value);

// const customer2 = {...customer};
// customer2.name = "Sohan";
// customer.address.city = "Gujarat";
// console.log(customer2);
// console.log(customer);

// const customer2 = structuredClone(customer);

// customer2.arr = [10,20,30,40];
// console.log(customer);
// console.log(customer2);