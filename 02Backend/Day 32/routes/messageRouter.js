import express from "express";
import authUserMiddleware from "../middlewares/authUserMiddleware.js";
import { getMessage, sendMessage } from "../controllers/messageController.js";
import authenticatedRateLimiter from "../middlewares/authenticatedRateLimiter.js";
import LoadUserMiddleware from "../middlewares/LoadUserMiddleware.js";
import tokenUsageMiddleware from "../middlewares/tokenUsageMiddleware.js"


const messageRouter = express.Router();

messageRouter.use(authUserMiddleware);
messageRouter.use(authenticatedRateLimiter);

messageRouter.post("/",tokenUsageMiddleware,LoadUserMiddleware,sendMessage);
messageRouter.get("/:chatId",LoadUserMiddleware,getMessage);
messageRouter.post("/:chatId",tokenUsageMiddleware,LoadUserMiddleware,sendMessage);

export default messageRouter;