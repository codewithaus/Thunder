
// const p1 = fetch("https://api.github.com/users?per_page=20");

// const p2 = p1.then((response) => {
//     return response.json();
// });

// p2.then((data) => {
//     console.log(data);
// });


// promise Chainin+g
// fetch("https://api.github.com/users?per_page=20")
// .then((response) => {
//     if(!response.ok){
//         throw new Error("Unable to fetch Data hatttt");
//     }
//     return response.json();
// })
// .then((data) => {
//     console.log(data);
// })
// .catch((error) => {
//     console.log(error);
// })
// .finally(() => {
//     console.log("I am final step");
// })



// How to create a promise

const p1 = new Promise((resolve,reject) => {

    setTimeout(() => {
        resolve({name: "Kishan", age: 18});
    }, 1000)
    // reject("Error Occured");
})

// p1.then((res) => {
//     console.log(res);
// })
// .catch((error) => {
//     console.log(error);
// }) 

console.log(p1);