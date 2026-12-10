import dotenv from "dotenv/config";
import express from "express";
import connectDB from "./config/database.js";
import { connectRedis } from "./config/redis.js";
import userRouter from "./routes/userRouter.js";
import messageRouter from "./routes/messageRouter.js";
import cookieParser from "cookie-parser";
import chatRouter from "./routes/chatRouter.js";
import cors from "cors";


const app = express();

app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        credentials: true,
    })
);

app.use(express.json());
app.use(cookieParser());



app.use("/user", userRouter);
app.use("/msg", messageRouter);
app.use("/chat",chatRouter);


const startServer = async () => {
    
    try{
        await connectDB();
        await connectRedis();
        const PORT = process.env.PORT || 3000;
        app.listen(PORT,"0.0.0.0",() => {
            console.log(`Server listening on prot ${PORT}`);
        })
    }
    catch(err){
        console.log(err);
    }
}

startServer();