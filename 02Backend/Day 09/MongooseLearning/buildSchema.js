import { Timestamp } from "mongodb";
import mongoose from "mongoose";

// name, accountNumber, city, age, balance, accountType

const userShema = new mongoose.Schema({
    name:{
        type: String,
        minLength:3,
        maxLength:20,
        trim: true,
        require: true //mandatory
    },
    accountNumber:{
        type: Number,
        require: true,
    },
    city:{
        type: String,
        minLength:3,
        maxLength:20,
        trim: true,
    },
    age:{
        type:Number,
        min: 18,
        max: 100
    },
    balance:{
        type: Number,
        min:0,
        require: true,
    },
    accountType:{
        type:String,
        require:true
    }
},{Timestamps:true});

const Customer = mongoose.model("customer",userShema)