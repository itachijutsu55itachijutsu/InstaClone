import { Conversation } from "../models/conversation.model.js";
import { Message } from "../models/message.model.js";
import { getRecvieverSocketId, io } from "../socket/socket.js";
import { User } from "../models/user.model.js";

export const sendMessage = async (req, res) => {
  try {
    const senderId = req.id;
    const receiverId = req.params.id;
    const { textMessage: message } = req.body;

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId],
      });
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      message,
    });

    if (newMessage) conversation.messages.push(newMessage._id);
    await Promise.all([conversation.save(), newMessage.save()]);

    // ✅ REAL-TIME: Socket.IO event emit karo
    const recieverSocketId = getRecvieverSocketId(receiverId);
    if (recieverSocketId) {
      io.to(recieverSocketId).emit("newMessage", newMessage);
    }

    return res.status(201).json({
      success: true,
      newMessage,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getMessage = async (req, res) => {
  try {
    const senderId = req.id;
    const receiverId = req.params.id;

    const conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    }).populate({
      path: "messages",
      options: { sort: { createdAt: 1 } },
    });

    if (!conversation)
      return res.status(200).json({ success: true, messages: [] });

    const recieverSocketId = getRecvieverSocketId(receiverId);

    // ❌ newMessage yahan exist nahi karta — is liye hata diya
    // if (recieverSocketId) {
    //   io.to(recieverSocketId).emit("newMessage", newMessage);
    // }

    // ✅ MESSAGE NOTIFICATION (existing data se)
    const lastMessage =
      conversation.messages[conversation.messages.length - 1];

    const senderDetails = await User.findById(senderId).select(
      "username profilePicture"
    );

    const messageNotification = {
      type: "message",
      senderId: senderId,
      senderDetails: senderDetails,
      message: lastMessage?.message?.substring(0, 30) || "",
    };

    if (recieverSocketId) {
      io.to(recieverSocketId).emit(
        "messageNotification",
        messageNotification
      );
    }

    return res.status(200).json({
      success: true,
      messages: conversation.messages,
    });
  } catch (error) {
    console.log(error);
  }
};
