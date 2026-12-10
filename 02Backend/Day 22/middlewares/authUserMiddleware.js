import jwt from "jsonwebtoken";
import User from "../model/userSchema.js";

const authUserMiddleware = async(req,res,next)=>{
    let payload;
    try{
        const {token} = req.cookies;
        payload = jwt.verify(token,process.env.JWT_SECRET);
    }
    catch(e){
        console.log(e);
        return res.status(401).json({message: "Invalid Token"});
    }

    try{
        const AuthUser = await User.findById({_id: payload.id});
        if(!AuthUser){
            return res.status(404).json({message: "User doesn't exist"})
        }

        req.user = AuthUser;
        next();
    }
    catch(err){
        console.log(err);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export default authUserMiddleware;