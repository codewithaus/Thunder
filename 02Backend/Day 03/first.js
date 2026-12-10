// 1.0.0
// patch: bug fixes: 1.0.1
// minor update: 1.1.0
// major update: involves in adding new features and changing existing features

function add(num1,num2,num3){

    if(typeof num1 == "number"&& typeof num2 == "number" && typeof num3 == "number")
    return num1+num2+num3;
}

function sub(num1,num2){

    if(typeof num1 == "number"&& typeof num2 == "number")
    return num1-num2;
}

function mul(num1,num2){
    
    if(typeof num1 == "number"&& typeof num2 == "number")
    return num1*num2;
}

function div(num1,num2){
    
    if(typeof num1 == "number"&& typeof num2 == "number")
    return num1/num2;
}

function fib(){
    return 10;
}

// add(2,3); will not work because of major update

module.exports = {add,sub,mul,div};