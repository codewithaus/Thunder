import express from "express";
import { login, logout, signup, profile } from "./controllers/userController.js";


const userRouter = express.Router();

userRouter.post("/login", login);
userRouter.post("/signup", login);
userRouter.post("/logout", login);
userRouter.get("/profile", login);

export default userRouter;