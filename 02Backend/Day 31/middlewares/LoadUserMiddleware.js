import User from "../model/userSchema.js";

const LoadUserMiddleware = async(req,res,next) => {
    try{
        const userId = req.user_id;
        const foundUser = await User.findById(userId);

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
    }
}

export default LoadUserMiddleware;