import jwt from "jsonwebtoken";
import { redisClient } from "../config/redis.js";

const authUserMiddleware = async(req,res,next)=>{
    try{
        const {token} = req.cookies;
        
        if (!token) {
            return res.status(401).json({
                message: "You need to login first"
            });
        }

        const payload = jwt.verify(token,process.env.JWT_SECRET);

        // Check Block Token in Redis
        const blockedToken = await redisClient.get(`blocklist: ${token}`);

        if(blockedToken === "blocked"){
            return res.status(401).json({
                message: "Please login again"
            });
        }

        req.userId = payload.id;
        req.token = token;
        req.tokenPayload = payload;
        next();
    }
    catch(e){
        console.log(e.message);
        if(e.name === "JsonWebTokenError" || e.name === "TokenExpiredError" || e.name === "NotBeforeError"){
            return res.status(401).json({
                message: "Invalid or Expired token"
            });
        }

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

export default authUserMiddleware;