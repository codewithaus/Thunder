//  what is function, why do we need it

// function greeting(){
//     console.log("Hello world");
// }

// greeting();

// function addNumber(a,b,...rest)
// {
//     let sum = a+b;

//     for(const x of rest)
//     {
//         sum += x;
//     }

//     return sum;
// }

// console.log(addNumber(1,2,3,4,5,6));



// function addNumber(a,b,c = 0,d = 0)
// {
//     // console.log(c);
//     // console.log(c);
//     return a+b+c+d;
// }

// console.log(addNumber(3,7));
// console.log(addNumber(3,7,5));
// console.log(addNumber(3,7,5,5));




// rest operator
// arr = [1,2,45,34,2,4,890,6]

// function addNumber(...arr)
// {
//     let sum = 0;
//     for(const x of arr)
//     {
//         sum += x;
//     }

//     return sum;
// }
// console.log(addNumber(1,2,45,34,2,4,890,6));


// const arr = [10,20,30,40,50,60];
// const [first,second,...third] = arr;

// console.log(first,second,third);





// function mult(a = 2,b = 3)
// {
//     console.log(`Multiplication: ${a*b}`);
// }

// function sum(a,b)
// {
//     mult(a,b);
//     console.log(`Addition: ${a+b}`);
// }






// second method to create function

// const greet = function()
// {
//     console.log("Hello Ji");
//     return 10;
// }

// greet();
// console.log(greet());


// const addNumber = function(a,b)
// {
//     return a+b;
// }

// console.log(addNumber(80,10));





// Third type se hum jis function ko banate hain: Ye aap sabse jada use karenge
// arrow function ()=>

// const greet = ()=> {
//     console.log("Hello Ji");
// }

// greet();
// const addnumber = (a,b) => {
//     return a+b;
// }


// const addnumber = (a,b) =>  a+b;
// console.log(addnumber(2,30));



// const square = (num) => num*num;

// when you have only one parameter then, no need to use this one also -->()
// const square = num => num*num;
// console.log(square(5));



// const user = () =>
// {
//     return{
//         name: "Kishan",
//         age: 17,
//     }
// };

// const user = () => ({name: "Kishan", age: 17})


// console.log(user());
