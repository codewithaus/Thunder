const http = require('http');
const url = require('url');


const server = http.createServer((request,response)=>{
    const parsed = url.parse(request.url,true);
    const operation = parsed.pathname.slice(1);
    const num1 = Number(parsed.query.num1);
    const num2 = Number(parsed.query.num2);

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


server.listen(5000,()=>{
    console.log("Server is listening at port 5000");
});