import express from "express";


const messageRouter = express.Router();
// const  = (req,res) => {
//     //function is defined here
// }

messageRouter.get("/profile", login);

export default messageRouter;