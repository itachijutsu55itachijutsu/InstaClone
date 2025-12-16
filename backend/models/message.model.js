import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    // Sender of the message
    senderId: {
      // ✅ sender → senderId
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Receiver of the message
    receiverId: {
      // ✅ receiver → receiverId
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    message: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
); // ✅ timestamps add karo (optional but useful)

export const Message = mongoose.model("Message", messageSchema);
