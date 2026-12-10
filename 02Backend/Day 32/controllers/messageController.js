import Message from "../model/messageSchema.js";
import Chat from "../model/chatSchema.js";
import mongoose from "mongoose";
import {generateAIResponse} from "../services/OpenRouterService.js";
import {buildMessagesForAI} from "../utils/chatContext.js";
import { addUserTokenUsage} from "../utils/userUsage.js";
import { addChatTokenUsage } from "../utils/tokenUsage.js";
import {updateSummaryIfNeeded} from "../services/summaryService.js";
import { redisClient } from "../config/redis.js";


// getMessage, sendMessage
export const getMessage = async(req,res) => {
    try{
        const chatId = req.params.chatId;

        // verify chatId 
        const chat = await Chat.findOne({
            _id: chatId,
            userId: req.user._id
        });

        if(!chat){
            return res.status(404).json({
                messages: "Chat not found"
            });
        }

        const messages = await Message.find({chatId: chatId}).sort({createdAt: 1})

        if(messages.length === 0){
            return res.status(200).json({
                messsage: "No messages yet",
                msg: [],
            });
        }

        res.status(200).json({
            messages: "Your all messages are here",
            msg: messages
        });
    }
    catch(e){
        console.log(e.message);
        res.status(500).json({
            messages: "Internal Server Error"
        });
    }
}

export const sendMessage = async(req,res) => {
    try{
        const {chatId} = req.params;
        const {content, model} = req.body;

        // 1. checking content
        if(!content || content.trim() === ""){
            return res.status(400).json({
                messages: "You have to message first"
            });
        }

        let chat;
        // 2. Existing chat case
        if(chatId){
            // Validate chatId
            if(!mongoose.Types.ObjectId.isValid(chatId)){
                return res.status(400).json({
                    messages: "Invalid chatId"
                });
            }

            chat = await Chat.findOne({
                _id: chatId,
                userId: req.user._id
            });

            if(!chat){
                return res.status(404).json({
                    message: "Chat not found"
                });
            }
            chat.topic = content.trim().slice(0,40);
        }


        // 3. New chat case
        else {
            if(!model){
                return res.status(400).json({
                    messages: "Model is required for new chat"
                });
            }
            
            chat = await Chat.create({
                userId: req.user._id,
                model,
                topic: content.trim().slice(0, 40),
            });
        }



        // Main code start from here
        const oldMessages = await Message.find({
            chatId: chat._id,
        })
            .sort({ createdAt: 1 })
            .skip(chat.summarizedTillMessageNumber);

    

        const messagesForAI = buildMessagesForAI({
            chat,
            oldMessages,
            currentMessage: content.trim(),
        });


        const { aiReply, usage } = await generateAIResponse({
            model: chat.model,
            messages: messagesForAI,
        });

    const userMessage = await Message.create({
      userId: req.user._id,
      chatId: chat._id,
      role: "user",
      content: content.trim()
    });

    const assistantMessage = await Message.create({
       userId: req.user._id,
       chatId: chat._id,
       role: "assistant",
       content: aiReply,
       usage
    });

    chat.messageCount += 2;

    if (chat.topic === "New Chat") {
      chat.topic = content.trim().slice(0, 40);
    }

    await addChatTokenUsage(chat, usage);
    const totalTokenUsed = await addUserTokenUsage(req.user, usage.totalTokens);

    
    // Calling-up Redis
    const tokenUsed = await redisClient.incrBy(
        req.tokenUsageKey,
        usage.totalTokens
    );

    if (tokenUsed === usage.totalTokens) {
        await redisClient.expire(
            req.tokenUsageKey,
            Number(process.env.TOKEN_WINDOW_SECONDS)
        );
    }

    updateSummaryIfNeeded(chat._id).catch((err) => {
      console.log("Summary update failed:", err.message);
    });

    await chat.save();

    return res.status(201).json({
        message: "Message sent successfully",
        chatId: chat._id,
        reply: aiReply,
        usage: {
            totalTokens: usage.totalTokens,
            totalTokenUsed: totalTokenUsed,
            tokenLimit: Number(process.env.TOKEN_LIMIT)
        },
        tokenUsed,
        userMessage,
        assistantMessage
    });

    }
    catch(e){
        console.log(e);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};