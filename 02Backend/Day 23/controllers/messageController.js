import Message from "../model/messageSchema.js";
import Chat from "../model/chatSchema.js";
import mongoose from "mongoose";
import {generateAIResponse} from "../services/OpenRouterService.js";
import {buildMessagesForAI} from "../utils/chatContext.js";
import {resetUsageIfNeeded, hasTokenLimitReached, addUserTokenUsage} from "../utils/userUsage.js";
import { addChatTokenUsage } from "../utils/tokenUsage.js";
import {updateSummaryIfNeeded} from "../services/summaryService.js";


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

        const messages = await Message.find({chatId: chatId}).sort({creadetAt: 1})

        if(messages.length === 0){
            return res.status(404).json({
                messsage: "This Chat does not have any messages yet"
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

        await resetUsageIfNeeded(req.user);

        if (hasTokenLimitReached(req.user)) {
            return res.status(429).json({
                message: "Token limit reached. Please try again after some time.",
                usage: req.user.usage,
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
            chat.topic = content.trim().slice(0,40);

            if(!chat){
                return res.status(404).json({
                    messages: "Chat not found"
                });
            }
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

    await addChatTokcenUsage(chat, usage);
    await addUserTokenUsage(req.user, usage.totalTokens);

    res.status(201).json({
      message: "Message sent successfully",
      chatId: chat._id,
      reply: aiReply,
      usage,
      userMessage,
      assistantMessage,
    });

    updateSummaryIfNeeded(chat._id).catch((err) => {
      console.log("Summary update failed:", err.message);
    });

    }
    catch(e){
        console.log(e);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};