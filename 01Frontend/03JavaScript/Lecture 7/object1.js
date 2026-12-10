// const user = {
//     name: "Kishan",
//     age: 20,
//     email: "kishan@gmail.com",
//     amount: 990
// }


// keys string ke form mein store hoti hai

// console.log(user.amount);
// console.log(user["name"]);
// console.log(user["age"]);
// console.log(user[amount]);




// const user = {
//     name: "Kishan",
//     age: 20,
//     email: "kishan@gmail.com",
//     amount: 990
// }

// // create a new key: value
// // user.adhar = 3892;
// // console.log(user);

// // update the value inside the object
// // user.age = 23;

// // delete user.email;


// console.log(user)



// const user = {
//     name: "Kishan",
//     age: 20,
//     email: "kishan@gmail.com",
//     amount: 990,
//     arr: [10,20,30,40],
//     greet: function()
//     {
//         return "Hello";
//     },

//     address: {
//         city: "dwarka",
//         pincode: 243164,
//     }
// }


// user.greet();
// user.name;
// console.log(user.arr);

// console.log(user.address.city);

// for(let i = 0;i < user.arr.length;i++)
// {
//     console.log(user.arr[i]);
// }

// for(const x of user.arr)
// {
//     console.log(x);
// }





//  const customer = {
//     name: "Kishan",
//     age: 17,
//     account_number: 68775,
//     balance: 66,
//     city: "Guwahati"
//  };


//  keys ko print karana hai?

// [ 'name', 'age', 'account_number', 'balance', 'city' ]
// console.log(Object.keys(customer));

// [ 'Kishan', '17', 68775, 66, 'Guwahati' ]
// console.log(Object.values(customer));


// keys and values ek saath chahiye
// [
//   [ 'name', 'Kishan' ],
//   [ 'age', '17' ],
//   [ 'account_number', 68775 ],
//   [ 'balance', 66 ],
//   [ 'city', 'Guwahati' ]
// ]
// console.log(Object.entries(customer));



// const customerkeys = Object.keys(customer);

// // console.log(customerkeys);

// for(const keys of customerkeys)
// {
//     console.log(keys, customer[keys]);
// }



// If I have an array, I can run for of loop here

// for(const key of Object.keys(customer))
// {
//     console.log(key);
// }


// for(const value of Object.values(customer))
// {
//     console.log(value);
// }

// 2D array
// for(const ans of Object.entries(customer))
// {
//     console.log(ans);
// }


// Destructuring
// for(const [key,value] of Object.entries(customer))
// {
//     console.log(key,value);
// }