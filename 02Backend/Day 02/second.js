const http = require('http');


const server = http.createServer((request,response)=>{
    const path = request.url.split('/');
    // path = ["", "add", "10", "29"];
    const operation = path[1];
    const num1 = Number(path[2]);
    const num2 = Number(path[3]);

    if(isNaN(num1) || isNaN(num2) || num1 < 0 || num2 < 0 || num1 == null || num2 == null || operation == null){
        response.end("Invalid URL");
    }
    else{
        if(operation === 'add'){
            response.end(JSON.stringify(num1+num2));
        }
        else if(operation === 'sub'){
            response.end(JSON.stringify(num1-num2));
        }
        else if(operation === 'mul'){
            response.end(JSON.stringify(num1*num2));
        }
        else if(operation === 'div'){
            response.end(JSON.stringify(num1/num2));
        }
        else{
            response.end("Invalid Operation");
        }
    }
    
})


server.listen(3000,()=>{
    console.log("Server is listening at 3000 port");
});