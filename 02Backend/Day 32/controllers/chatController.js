import Chat from "../model/chatSchema.js";
import Message from "../model/messageSchema.js"

// req.user = user ki info
export const getRecentChat = async(req,res)=>{
    try{
        const chats = await Chat.find({userId:req.user._id}).select("topic updatedAt").sort({updatedAt: -1})
        .limit(20);

        res.status(200).json({
            message: "Recent Chats",
            chats
        });
    }
    catch(e){
        console.log(e);
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const getSingleChat = async(req,res)=>{
    try{
        const {chatId} = req.params;
        const chat = await Chat.findOne({
            _id: chatId,
            userId: req.user._id
        });
        if(!chat){
            return res.status(403).json({
                message: "You are not allowed to do this"
            })
        }

        res.status(200).json({
            chatId: chat._id,
            userId: chat.userId,
            topic: chat.topic,
            usage: chat.usage
        });
    }
    catch(e){
        console.log(e);
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const createChat = async(req,res)=>{
    try{
        const {model} = req.body;
        if(!model){
            return res.status(400).json({
                message: "Model name is missing"
            })
        }

        // create Chat
        const chats = await Chat.create({
            userId: req.user._id,
            model
        })

        res.status(201).json({
            message: "Chat created successfully",
            chatId: chats._id,
            userId: chats.userId,
            model,
            topic: chats.topic,
            createdAt: chats.createdAt
        })

    }
    catch(e){
        console.log(e);
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const deleteChat = async(req,res)=>{
    try{
        const {chatId} = req.params;
        const chat = await Chat.findOne({
            _id: chatId,
            userId: req.user.id
        });
        if(!chat){
            return res.status(403).json({
                message: "You are not allowed to do this or The Chat is not exist"
            });
        }

        // delete it's whole message
        await Message.deleteMany({
            chatId,
            userId: req.user.id
        });

        // delete chat
        await Chat.deleteOne({
            _id: chatId,
            userId: req.user.id
        });

        res.status(200).json({
            message: "chat deleted"
        })
    }
    catch(e){
        console.log(e);
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}