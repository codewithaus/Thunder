import User from "../model/userSchema.js";
import Message from "../model/messageSchema.js";
import Chat from "../model/chatSchema.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { signupSchema } from "../validators/userValidators.js";
import { loginSchema } from "../validators/userValidators.js";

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
        // validate all this data
        const result = signupSchema.safeParse(req.body);
        if(!result.success){
            return res.status(400).json({
                message: result.error.issues[0].message
            })
        }

        const {name, age, email, password} = result.data;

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

        res.status(201).json({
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
        // validate all this data
        const result = loginSchema.saveParse(req.body);
        if(!result.success){
            return res.status(400).json({
                message: result.error.issues[0].message
            })
        }

        const {email, password} = result.data;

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

export const DeleteProfile = async(req,res) => {
    try{
        const {userId} = req.params;

        // finding user
        const user = await User.findOne({_id: userId});
        if(!user){
            return res.status(404).json({
                messages: "User not found"
            });
        }

        // Deleting messages
        await Message.deleteMany({
            userId: user._id,
        });

        // Deleting chats
        await Chat.deleteMany({userId: user._id});

        // Deleting user
        await User.deleteOne({_id: user._id});

        res.status(200).json({
            messages: "User deleted successfully"
        });
    }
    catch(e){
        console.log(e.message);
        res.status(500).json({
            messages: "Internal server error"
        });
    }
}