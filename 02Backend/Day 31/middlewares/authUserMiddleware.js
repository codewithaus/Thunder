import jwt from "jsonwebtoken";

const authUserMiddleware = async(req,res,next)=>{
    let payload;
    try{
        const {token} = req.cookies;
        payload = jwt.verify(token,process.env.JWT_SECRET);

        req.user_id = payload.id;
        next();
    }
    catch(e){
        console.log(e);
        return res.status(401).json({message: "Invalid Token"});
    }
}

export default authUserMiddleware;