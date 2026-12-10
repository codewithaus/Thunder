import express from "express";
import fs from "fs"

const app = express();
app.use(express.json());

const DB_path = "./database.txt";

function readDB(){
    const data = fs.readFileSync(DB_path, "utf-8");
    return JSON.parse(data);
}

function writeDB(data){
    fs.writeFileSync(DB_path,JSON.stringify(data,null,2));;
}

// Home page
app.get("/",(req,res)=>{
    res.json({message:"Welcome! this bank is only a saving account bank you cannot withdraw money from it"});
})

// fetch data
app.get("/user/:accountNumber",(req,res)=>{
    try{
        const accountId = Number(req.params.accountNumber);
        const account = readDB();
        const user = account.find((obj) => obj.accountNumber == accountId);
        if(!user) return res.status(404).json({message:"User not found"});
        res.json(user);
    } catch(error){
        res.status(500).json({message:"Something went wrong"});
    }
})

// account creation
app.post("/user",(req,res)=>{
    try{
        const user = req.body;
        const account = readDB();

        if(!user.accountNumber || user.balance === undefined){
            return res.status(400).json({message: "accountNumber and balance are required"});
        }
        if(typeof user.balance !== "number" || isNaN(user.balance)){
            return res.status(400).json({message: "balance must be a number"});
        }
        const exists = account.some(a => a.accountNumber == user.accountNumber);
        if(exists){
            return res.status(409).json({message: "Account already exists"});
        }

        account.push(user);
        writeDB(account);
        res.json({message:"User created successfully"});

    } catch(error){
        res.status(500).json({message:"Something went wrong"});
    }
})

// delete user data
app.delete("/user",(req,res)=>{
   try{
        const accountId = Number(req.body.accountNumber);
        const account = readDB();

        // const newAccount = account.filter((a) => a.accountNumber != accountId);
        // writeDB(newAccount);
        // res.json({message:"Account deleted successfully"});

        const index = account.findIndex((p) => p.accountNumber == accountId);
        if(index === -1){
            return res.status(404).json({message:"User not found"});
        }
        account.splice(index,1);
        writeDB(account);
        res.json({message:"Account deleted successfully"});
    } catch(error) {
        res.status(500).json({message:"Something went wrong"});
    }
})


// balance update
app.patch("/user",(req,res)=>{
   try{
        const balanceUpdate = Number(req.body.balance);
        const accountId = Number(req.body.accountNumber);
        const newName = req.body.name;
        const newAge = Number(req.body.age);
        const newCity = req.body.city;

        // verification
        if(!accountId){
            return res.status(404).json({message: "Without accountNumber you cannot update your data"})
        }
        if(Number.isNaN(balanceUpdate) || Number.isNaN(accountId)){
            return res.status(400).json({message: "accountNumber & balance must a number"});
        }

        // Reading/Finding user
        const account = readDB();
        const user = account.find((obj) => obj.accountNumber == accountId);
        if(!user) return res.status(404).json({message:"User not found"});

        // Taking actions
        // action on balance
        if(balanceUpdate){
            user.balance += balanceUpdate;
        }

        // name verification and action
        if(newName === user.name ||typeof newName !== "string" || /\d/.test(newName)){
            return res.status(404).json({message: "User name already exists or it is not a proper string"});
        }
        if(newName){
            user.name = newName;
        }

        // age verification and action
        if(isNaN(newAge) || !/\d/.test(newAge)){
            return res.status(404).json({message:"Invalid age!"});
        }
        if(newAge){
            user.age = newAge;
        }

        // city verification and action
        if(typeof newCity !== "string" || /\d/.test(newCity)){
            return res.status(404).json({message:"It is not a proper string"});
        }
        if(newCity){
            user.city = newCity;
        }

        writeDB(account);
        res.json({message:"User updated successfully",user});

    } catch(error){
        res.status(500).json({message:"Something went wrong"});
    }
})


app.listen(3000,() => {
    console.log("Server is listening at port 3000");
})