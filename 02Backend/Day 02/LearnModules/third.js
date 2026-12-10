// const [pay,sub] = require('./second.js');
const {sum,hello} = require('./second.js');

console.log("I am third");

// hello(2,3);
// add(7,9);

function mul(){
    console.log("I am mul");
}

function add(){
    console.log("I am add");
}


module.exports = {mul,add};