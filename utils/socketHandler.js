import messageModel from "../models/message.model.js";
import userModel from "../models/user.model.js";



export const socketSetup = async(io)=>{
    io.on("connection",(socket)=>{
      console.log("User Connected",socket.id)

      socket.on("disconnect",()=>{
        console.log("User Disconnected",socket.id)
      })
    })
}

//send message

socket.on("message:send",async(data)=>{
    try{
        const {message,receiver} = data;

        const newMessage = new messageModel({
            sender:socket.userId,
            receiver,
            message,
            seen:false,
        })
        await newMessage.save();

        await messageModel.populate('sender','username profilPicture isOnline')
        await messageModel.populate('receiver','username profilPicture isOnline')

        const messageData = newMessage;

        // private message
        io.to(reciver).emit("message:receiver", messageData);
        socket.emit("message:sender",messageData);
    }
    catch(err){
        resizeBy.status(500).json({
            message:err.message,
            success:false
        })
    }
})

//typing indicator
socket.on("typing:start",(data)=>{
    
  const {receiver} = data;
  io.to(receiver).emit("typing:start",{receiver})
   
})


//stop typing indicator

socket.on("typing:stop",(data)=>{
    const {receiver} = data;
    io.to(receiver).emit("typing:stop",{receiver})
})