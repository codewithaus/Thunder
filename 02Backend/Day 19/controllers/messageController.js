import Message from "../model/messageSchema.js";
import Chat from "../model/chatSchema.js";


// getMessage, sendMessage
export const getMessage = async(req,res) => {
    try{
        const chatId = req.params.id;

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

        // if(!message){
        //     return res.status(404).json({
        //         messsage: "Messages not found"
        //     });
        // }
        res.status(200).json({
            messages: "Ypur all messages are here",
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
        const {content} = req.body;

        if(!content || content.trim() === ""){
            return res.status(400).json({
                messages: "Message invalid"
            });
        }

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

        // creating message
        const Usermessage = await Message.create({
            userId: req.user._id,
            chatId: chatId,
            role: "user",
            content: content
        });


        // send content to AI and save it's reply
        const dummyReply = "I am fine";
        const assistantMessage = await Message.create({
            userId: req.user._id,
            chatId: chatId,
            role: "user",
            content: content
        });

        res.status(201).json({
            messages: dummyReply
        });

    }
    catch(e){
        console.log(e.message);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}