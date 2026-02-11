import messageModel from "../models/message.model.js";
import userSchema from "../models/user.model.js"
export const getMessage =async(req,res)=>{
    try{
     const {id} = req.params;
     const sender = req.user._id;

     const message = await messageModel.find
     ({$or:[{sender:sender, receiver:id},
        {sender:id,receiver:sender}]})
     .populate("sender").populate("receiver");

     res.status(201).json({
        message:"Message Fetched Successfully",
        success:true,
        data:message.reverse()
     })
    }
    catch(err){
        res.status(500).json({
            message:err.message || "Internal Server Error",
            success:false
        })
    }
}

export const getOnlineUser = async(req,res)=>{
    try{
    const onlineUser = await userSchema
    .find({isOnline:true})
    .select("username profilePicture isOnline")

    if(!onlineUser){
        res.status(400).json({
            message:"No online users found",
            success:false
        })
    }
    }
    catch(err){
        res.status(500).json({
            message:err.message || "Internal Server Error",
            success:false
        })  
    }
}