import express from "express";
import { login, logout, signup, profile, DeleteProfile } from "./controllers/userController.js";
import authUserMiddleware from "../middlewares/authUserMiddleware.js";


const userRouter = express.Router();

userRouter.post("/login", login);
userRouter.post("/signup", signup);
userRouter.post("/logout", logout);
userRouter.get("/profile",authUserMiddleware,profile);
userRouter.delete("/profile/:userId",authUserMiddleware,DeleteProfile);

export default userRouter;