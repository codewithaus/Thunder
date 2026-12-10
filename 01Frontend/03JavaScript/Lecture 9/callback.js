// const arr = [43,1,78,2,33,22,90,98,0];

// Array.prototype.sorting = function(callback){
//     for(let i = 0;i < arr.length-1; i++)
//     {
//         for(let j = 0;j < arr.length - i - 1 ;j++)
//         {
//             if(callback(arr[j], arr[j+1]))
//             {
//                 let temp = arr[j+1];
//                 arr[j+1] = arr[j];
//                 arr[j] = temp;
//             }
//         }
//     }
// }

// arr.sorting((a,b) => (a>b));
// // a > b: swap a and b
// // don't swap
// console.log(arr);