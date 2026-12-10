import express from "express";
import { login, logout, signup, profile, DeleteProfile } from "../controllers/userController.js";
import authUserMiddleware from "../middlewares/authUserMiddleware.js";
import { unauthenticatedRateLimiter } from "../middlewares/unauthenticatedRateLimiter.js";
import authenticatedRateLimiter from "../middlewares/authenticatedRateLimiter.js";
import LoadUserMiddleware from "../middlewares/LoadUserMiddleware.js";


const userRouter = express.Router();

userRouter.post("/login",unauthenticatedRateLimiter,login);
userRouter.post("/signup",unauthenticatedRateLimiter,signup);
userRouter.post("/logout",authUserMiddleware,authenticatedRateLimiter,logout);
userRouter.get("/profile",authUserMiddleware,authenticatedRateLimiter,LoadUserMiddleware,profile);
userRouter.delete("/delete",authUserMiddleware,authenticatedRateLimiter,LoadUserMiddleware,DeleteProfile);

export default userRouter;