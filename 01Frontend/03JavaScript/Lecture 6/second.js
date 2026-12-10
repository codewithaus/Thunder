// It store the Heterogenous type of data: It can store any type of data inside it

// let user = [10,20,"Kishan",true];

// console.log(user);

// can I update or alter the value inside the array

// user[1] = "Kishan Bhai";

// console.log(user);


// let num = [10,20,30,40,50];

// push(Insert an element in the array at the end) or pop(delete an element from the end of the array)
// num.push(60,70,80,90);
// num.pop();
// num.pop();
// console.log(num);

// delete or insert element at the start of an array

// unshift:Insert element at the beginning of the array
// num.unshift(1,2,9);

// delete element at the start
// num.shift();
// console.log(num);


// push, pop, unshift, shift


// let arr = [10,20,"Hi how are you ? are you fine?", true, 80];

// console.log(arr[2]);

// for of loop ka use bohot karte hain


// let num = [10,20,30,40,50];

// for(let x of num)
// {
//     console.log(x);
// }






// const a = marks.slice(1,4);

// console.log(a);
// console.log(marks);

// slice doesn't change the original array, it just create a new copy of the particular portion and give it back


// let marks = [10,20,30,40,50,60,70];
// const a = marks.splice(2,5,5,70);
// // console.log(a);
// // console.log(marks);

// console.log(marks[2]);


// splice return a new array from particular index, second: total element



let marks = [10,20,30,40,50,60,70];

// starting element: splice: Delete, insert karane ke liye kar sakte hain

// const a = marks.splice(0,2,100,200);

// console.log(marks);

// const b = marks.splice(3,3,400,500,600);

// console.log(marks);

marks.splice(2,0,41,91);
console.log(marks);




