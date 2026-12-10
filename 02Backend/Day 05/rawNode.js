import http from 'http';

const Database = [
    {name:"rohini", age:10, email:"rohini@gmail.com", city:"Banglore"},
    {name:"mohan", age:20, email:"mohan@gmail.com", city:"guwahati"},
    {name:"Massive", age:30, email:"massive@gmail.com", city:"mumbai"}
];

const server = http.createServer((req,res) => {

    if(req.method=="GET" && req.url=="/user"){
        res.end(JSON.stringify(Database,null,2));
    }
    else if(req.method=="POST" && req.url=="/user"){
        let body = "";
        req.on("data",(chunk)=>{
            body+=chunk;
        })
        req.on('end', ()=>{
            const user = JSON.parse(body); //So that it can convert into js object
            Database.push(user);
            res.end(JSON.stringify(user));
        })
    }
    else if(req.method=="PATCH" &&req.url=="/user"){
        let body = "";
        req.on("data",(chunk)=>{
            body+=chunk;
        })
        req.on('end', ()=>{
            const user = JSON.parse(body); //So that it can convert into js object
            
            const findUser = Database.find((detail) => detail.email == user.email);

            Object.assign(findUser,user);
            res.end("User updated successfully");

            // for(let i = 0;i < Database.length;i++){
            //     if(Database[i].email==user.email){
            //         Database[i].age = user.age;
            //         res.end(JSON.stringify(Database[i],null,2));
            //     }
            // }
        })
    }
    







    // if(req.method=="GET" && req.url=="/user"){
    //     res.end("Coder Army ki jay");
    // }
    // else if(req.method=="POST" &&req.url=="/user"){
    //     res.end("User data is created successfully");
    // }
    // else if(req.method=="PATCH" &&req.url=="/user"){
    //     res.end("User data is PATCHED successfully");
    // }
    // else if(req.method=="PUT" &&req.url=="/user"){
    //     res.end("User data is PUT successfully");
    // }
    // else if(req.method=="DELETE" &&req.url=="/user"){
    //     res.end("User data is Deleted successfully");
    // }
    // else{
    //     res.end("Invalid Path");
    // }
})


server.listen(3000,()=>{
    console.log("Server is listening at prot 3000");
})