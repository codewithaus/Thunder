// const http = require('http');

// const server = http.createServer((req,res) => {

//     res.end("Hello Coder Army");

// })

// server.listen(3000, ()=>{
//     console.log("Server is listening at port 3000")
// });

const validator = require('validator');

const email = 'kishang@mail.com';
const password = 'Rohit@90scoRer';
const comment = 'sjadyuterrf skjhfghruiweuf fjsdhfklshdkjheru ksiuahjf  hyruterhohijpyj;puo';

console.log(validator.isEmail(email));
console.log(validator.isStrongPassword(password));
// format check
// Password strong hai
