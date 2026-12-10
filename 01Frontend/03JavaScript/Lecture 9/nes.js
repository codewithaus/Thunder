let arr = [10,20,30];

Array.prototype.myMethod = function()
{
    console.log(this);
};

arr.myMethod();
console.log(arr);