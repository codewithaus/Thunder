import User from "../model/userSchema.js";

const LoadUserMiddleware = async(req,res,next) => {
    try{
        const foundUser = await User.findById(req.userId);

        if(!foundUser){
            return res.status(404).json({
                message: "User not found"
            });
        }

        req.user = foundUser;
        next();
    }
    catch(err){
        console.log(err.message);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

export default LoadUserMiddleware;