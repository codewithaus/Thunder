import express from "express";
import connectDB from "./config/database.js";
import dotenv from "dotemv";
import userRouter from "./routes/userRouter.js";
import messageRouter from "./routes/messageRouter.js";



dotenv.config();
// process.env = {}


const app = express();
app.use(express.json);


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
