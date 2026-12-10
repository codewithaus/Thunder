// // callback


// function add(a,b)
// {
//     return (a+b);
// }
// function sub(a,b)
// {
//     return (a-b);
// }
// function mult(a,b)
// {
//     return (a*b);
// }


// function calculator(num1,num2,callback)
// {
//     console.log("I am doing calculation...");
//     const result = callback(num1,num2);

//     console.log(`Your result: ${result}`);
// }

// // calculator(4,5,sub);

// // calculator(4,2,function(a,b){
// //     return a/b;
// // })

// calculator(6,6,(a,b) => {
//     return a/b;
// })