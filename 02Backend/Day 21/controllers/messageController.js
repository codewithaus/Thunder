import Message from "../model/messageSchema.js";
import Chat from "../model/chatSchema.js";
import mongoose from "mongoose";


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
                topic: content.trim().slice(0,40)
            });
        }


        // 4. Save user message
        const UserMessage = await Message.create({
            userId: req.user._id,
            chatId: chat._id,
            role: "user",
            content: content.trim()
        });

        // 5. Dummy AI reply for now only
        const aiReply = "I am fine";

        // 6. Save assistant message
        const assistantMessage = await Message.create({
            userId: req.user._id,
            chatId: chat._id,
            role: "assistant",
            content: aiReply
        });


        // 7. Update chat metadata
        chat.messageCount += 2;
        await chat.save();

        // 8. send message
        res.status(201).json({
            messages: "Message sent successfully",
            chatId: chat._id,
            UserMessage,
            assistantMessage
        });

    }
    catch(e){
        console.log(e.message);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};