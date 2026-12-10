import { Timestamp } from "mongodb";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        minLength:3,
        maxLength:20,
        trim: true,
        require: true //mandatory
    },
    age:{
        type: Number,
        min: 18,
        max: 100
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type: String
    }
},{timestamps:true});

const User = mongoose.model("User",userSchema);
// customers: collection build hojayega
export default User;