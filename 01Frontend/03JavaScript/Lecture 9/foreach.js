const arr = [10,20,8,19,14,23];

// const printer = (num,index,a) => {
//     console.log(num,index,a);
// }

Array.prototype.forEk = function(callback,array){
    for(let i = 0;i < array.length; i++)
    {
        callback(array[i],i,array);
    }
    
}



arr.forEk((num,index,naam) => {
    console.log(num,index,naam);
},arr);

// first val: array elements, second val: index, third: whole array




// arr.forEach((num,index) => {
//     console.log(num,index,arr);
// });