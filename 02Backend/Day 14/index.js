import bcrypt from "bcrypt";


const plainPassword = "Rohit@456";

const salt = await bcrypt.genSalt(12);
console.log(salt);

const hash = await bcrypt.hash(plainPassword,salt);
console.log(hash);



// hash+salt
// const hashPassword = await bcrypt.hash(plainPassword,1);
// console.log(hashPassword);

// const isMatch = await bcrypt.compare(plainPassword, "$2b$04$lCCUxBqYk.csqnn1I36nKu7ceUBuzUMHiGZK3BYj8oXS6ZiC/ubdq");
// console.log(isMatch);

// Rohit@456: $2b$10$G0raOGuJs.t/0JSpY7vWm.2VleB/ePwNrKr9uga8r3itDTdmR4lTS
// Rohit@456: $2b$10$AsGJISY9lI/BIwxWr9Akee8cxcWrNp39nPWDqjn2ioDM/QhXMF8uG
// Rohit@456: $2b$04$lCCUxBqYk.csqnn1I36nKu7ceUBuzUMHiGZK3BYj8oXS6ZiC/ubdq