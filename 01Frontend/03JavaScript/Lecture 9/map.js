


const arr = [10,20,40,73,18];


const My_map = (num) => num*5;
Array.prototype.MAP = function(fn)
{
    const new_Array = [];
    for(const x of this)
    {
        new_Array.push(fn(x));
    }
    return new_Array;
}

console.log(arr.MAP(My_map));
// console.log(NewArray);



const NewArray = arr.map((num)=> num*5);