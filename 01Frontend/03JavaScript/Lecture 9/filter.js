
const arr = [3,54,18,11,20,19,2];
const another_one = [89,33,1,0,23,22,1,5,8,77,543];


const filtering = (num) => num>10;
Array.prototype.filtered = function(callback,array){
    const answer = [];

    for(let num of array)
    {
        if(callback(num)){
            answer.push(num);
        }
    }

    return answer;
}

// console.log(arr.filtered(filtering));
console.log(another_one.filtered(filtering,another_one));



// const filtered = arr.filter((num) => num>10);
// console.log(filtered);