// const obj = require('./second.js');
// const {payment,hello} = obj;

const [pay,sub] = require('./second.js');
const {mul,add} = require('./third.js');


console.log("Hello Ji");
let a = 10;
let b = 20;
// console.log(a+b);

pay(500);
sub();
mul();
add();