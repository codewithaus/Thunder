
// let balance = 200;

// make balance a private variable


// const user1 = {
//     balance: 1000,
//     credit: function(amount){
//         if(typeof amount === "number")
//         this.balance += amount;
//     },
//     debit:  function(amount){
//         if(typeof amount === "number" && amount <= this.balance && amount > 0)
//         this.balance -= amount;
//     },
//     checkBalance: function(){
//         return this.balance;
//     }
// }

// user1.credit(5000);
// user1.debit(6000);
// console.log(user1.checkBalance());




// function Bank(){
//     let balance = 0;

//     function credit(amount){
//         if(typeof amount === "number")
//         balance += amount;
//     }

//     function debit(amount) {
//         if(typeof amount === "number" && amount <= balance && amount > 0)
//         balance -= amount;
//     }

//     function checkBalance(){
//         console.log(balance);
//     }

    // return [credit,debit,checkBalance];
    // return{
    //     credit: credit,
    //     debit: debit,
    //     check:checkBalance
    // }

//     return{
//         credit,debit,checkBalance
//     }
// };

// const inc = Bank();

// inc.credit(2000);
// inc.debit(200)
// inc.checkBalance();

// inc[0](200);
// inc[1](150);
// inc[2]();





function bank(){
   let balance = 1000;
    return{
        credit: function(amount){
            if(typeof amount === "number")
            balance += amount;
        },
        debit:  function(amount){
            if(typeof amount === "number" && amount <= balance && amount > 0)
            balance -= amount;
        },
        checkBalance: function(){
           console.log(balance);
        }
    };
};5


const users = bank();

users.credit(200);
users.checkBalance();