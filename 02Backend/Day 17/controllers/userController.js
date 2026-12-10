import User from "../model/userSchema.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// login
// logout
// signup
// profile

const createToken = (id,email)=>{
    if(!process.env.JWT_SECRET){
        throw new Error("JWT Secret key is missing")
    }

    const token = jwt.sign({id,email},process.env.JWT_SECRET,{expiresIn:"1h"});
    return token;
}

const cookiesOption = {
    httpOnly: true,
    secure: false,
    maxAge: 60*60*1000
}

export const signup = async (req,res) => {
    try{
        const {name, age, email, password} = req.body;
        if(!email || !password || !name){
            return res.status(400).json({
                message: "Email, password or name some fields are missing"
            })
        }

        // is email already exist?
        const user = await User.findOne({email});
        if(user){
            return res.status(409).json({
                message: "Email Id already exist"
            })
        }

        const hashPassword = await bcrypt.hash(password,12);
        const userCreated = await User.create({
            name,
            age,
            email,
            password: hashPassword
        });


        // create token
        const token = createToken(userCreated._id, email);
        res.cookie("token",token,cookiesOption);

        res.status(4001).json({
            message: "User created successfully",
            name,
            age,
            email
        });
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const login = async (req,res) => {
    try{
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                message: "Email, password or some fields are missing"
            })
        }

        // verify password
        const user = await User.findOne({email});
        if(!user){
            return res.status(401).json({
                message: "Invalid credential"
            });
        }

        // match password
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(401).json({message: "Invalid Password"});
        }

        const token = createToken(user._id,email);
        res.cookie("token",token,cookiesOption);

        res.status(200).json({
            message: "User logged in successfully",
            name: user.name,
            age: user.age,
            email: user.email,
            usage: user.usage
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({message: "Internal server Error"});
    }
}

export const logout = (req,res) => {
    res.clearCookie("token",{
        httpOnly: true,
        secure: false,
    });

    res.status(200).json({
        message: "User logged Out Successfully"
    })
}

export const profile = async(req,res) => {
    try{
        // Send profile info
        const profile = req.user;
        res.status(200).json({
            name: profile.name,
            age: profile.age,
            email: profile.email,
            usage: profile.usage 
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({message: "Internal Server Error"});
    }
}