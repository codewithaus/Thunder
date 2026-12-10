import express from "express";
import connectDB from "./config/database.js";
import dotenv from "dotemv";
import userRouter from "./routes/userRouter.js";
import messageRouter from "./routes/messageRouter.js";
import cookieParser from "cookie-parser";



dotenv.config();


const app = express();


app.use(express.json);
app.use(cookieParser());


app.use("/user", userRouter);
app.use("/msg", messageRouter);



const startServer = async ()=> {
    
    try{
        await connectDB();
        app.listen(process.env.PORT,() => {
            console.log(`Server has started listening at prot ${process.env.PORT}`);
        })
    }
    catch(err){
        console.log(err);
    }
}

startServer();
