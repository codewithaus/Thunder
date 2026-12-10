import express from 'express'
const app = express();


const isVerified = false;

app.use("/practice",(req,res,next) => {
    if(!isVerified){
        res.send("Kindly please Login");
        // return;
    }else{
        next();
    }
})

app.get("/",(req,res) => {
    res.send("This is your home page");
})

app.get("/practice",(req,res) => {
    res.send("This is your problem page");
})

app.get("/practice/:id",(req,res) => {
    res.send(`This is problem number ${req.params.id}`);
})

app.post("/practice",(req,res) => {
    res.send("Your post is created");
})

app.listen(3000,()=>{
    console.log("I am listening at port 3000");
});