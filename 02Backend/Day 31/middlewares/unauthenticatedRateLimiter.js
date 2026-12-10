import { redisClient } from "../config/redis.js";

export const unauthenticatedRateLimiter = async(req, res, next) => {
    try{

        // Track on the basis of IP address: key: ip address, value: 0, ttl = 60;

        const key = `rate-limit-ip: ${req.ip}`;

        const limit = await redisClient.incr(key);

        if(limit==1){
            await redisClient.expire(key,60);
        }

        if(limit>10){
            const remainingTime = await redisClient.ttl(key);

            return res.status(429).json({
                message: `Too many requests. Try again after ${remainingTime} seconds`
            });
        }

        next();
    }
    catch(err){
        console.log(err.message);
        
        // If redis fails then don't stop the whole program
        next();
    }
}