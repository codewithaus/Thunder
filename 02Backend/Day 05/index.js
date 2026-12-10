import express from "express"

const app = express();
// app ek object hai, get aur baki sab uske mathods, 2 argument: url match karata hai, callback ko implement kar deta hai
const Database = [];


app.use(express.json());

app.get("/user", (req,res) => {
    res.send("Mere toh maje hai");
});

app.get("/",(req,res) => {
    res.send("Welcome to Home page");
});

app.post("/user",(req,res) => {
    console.log(req.body);
    res.send("Post create kar di hai");
});

app.delete("/user",(req,res) => {
    res.send("I have Deleted");
});

app.listen(3000, ()=>{
    console.log("I am listening at port 3000")
})