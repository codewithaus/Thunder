import express from "express";
import mongoose from "mongoose";
import User from "./userSchema.js";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import bcrypt from "bcrypt"


await mongoose.connect("mongodb://kishancpp1_db_user:J0Vt9NxT3JrIdM04@ac-jbwiac9-shard-00-00.8ya3cjd.mongodb.net:27017,ac-jbwiac9-shard-00-01.8ya3cjd.mongodb.net:27017,ac-jbwiac9-shard-00-02.8ya3cjd.mongodb.net:27017/LearnAuth?ssl=true&replicaSet=atlas-sw489e-shard-0&authSource=admin&appName=Cluster0")
const app = express();

app.use(cookieParser());
app.use(express.json());




app.post("/signup",async(req,res) => {

    const {name,age,email,password} = req.body;

    const hashedPassword = await bcrypt.hash(password,12);

    const u = await User.create({
        name,age,email,password: hashedPassword
    });

    // token bhejna padega
    // payload, secret key, optional field
    const token = jwt.sign({
        name:name,
        email:email
    },
    "Kishan@123",
    {expiresIn:"1h"});

    // creat kab hua: iat: 2pm
    // expire kab hua hoga: exp: 3pm

    res.cookie("token",token,{
        httpOnly: true,
        secure: false,
        maxAge: 60*50*1000
    });


    res.json({
        message: "User Profile is created"
    });

})


app.get("/user",async(req,res) => {
    // verification of token
    const {token} = req.cookies;

    // check validation of token
    const payload = jwt.verify(token, "Kishan@123");

    // find user
    const u = await User.findOne({email: payload.email});
    if(u){
        res.json({
            message: "User details",
            email: u.email,
            age: u.age
        });
    }
    else {
        res.json({
            message:"User not found"
        })
    }
})


app.post("/login",async(req,res) => {
    const {email,password} = req.body;

    // verify it's password
    const u = await User.findOne({email:email});
    if(u){
        const isMatched = await bcrypt.compare(password,u.password)
        if(isMatched){
            const token = jwt.sign({
                name:u.name,
                email:email
            },
            "Kishan@123",
            {expiresIn:"1h"});

            // creat kab hua: iat: 2pm
            // expire kab hua hoga: exp: 3pm

            res.cookie("token",token,{
                httpOnly: true,
                secure: false,
                maxAge: 60*50*1000
            });


            res.json({
                message: "User logged in successfully"
            });
        }
        else{
            return res.json({
                    message:"incorrect credentials"
                    });
        }
    }
    else {
        res.json({
            message: "User not found"
        })
    }
})



app.listen(3000,()=>{
    console.log("Server is listening at port 3000");
})