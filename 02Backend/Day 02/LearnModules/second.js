// console.log("I am processing the payment");

function payment(num1){
    console.log(`Payment of rupees ${num1} is completed`);
}

function sub(){
    console.log("I am sub");
}

// exports.hello = function(){
//     console.log("New but experienced");
// }

// exports.add =  function(){
//     console.log("I am add");
// }

module.exports = [payment,sub];