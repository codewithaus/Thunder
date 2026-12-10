const http = require('http');
const url = require('url');

const Database = [
    {name: "Kishan", age: 18, email: "dubeyKishan@gmail.com"},
    {name: "Rohit", age: 122, email: "negiRohit@gmail.com"}
]

function createUser(user){
    Database.push(user)
}

function Deleteuser(user){
    let index = 0;
    for(let i=0; i<Database.length;i++){
        if(Database[i].email == user.email){
            Database.splice(i,1)
            break;
        }
    }

}

function patchupdate(user){
    for(let i  = 0;i < Database.length;i++){
        if(Database[i].email == user.email){
            Database[i].age = 100;
            break;
        }
    }
}

const server = http.createServer((req,res) =>{

    const parsed = url.parse(req.url, true);
    const operation = parsed.pathname.slice(1);


    if(operation == "deleteuser"){
        Deleteuser(parsed.query);
        res.end("User is Deleted");
        return;
    }
    else if(operation == "createuser"){
        createUser(parsed.query);
        res.end("User is created");
        return;
    }
    else if(operation == "userinfo"){
        res.end(JSON.stringify(Database));
        return;
    }
    else if(operation == "updateuser"){
        patchupdate(parsed.query);
        res.end("user updated");
    }

});

server.listen(3000,()=>{
    console.log("Server is listening at port 3000");
})