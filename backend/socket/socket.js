import { Server } from "socket.io";
import express from "express";
import http from "http";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

const userSocketMap = {};

export const getRecvieverSocketId = (receiverId) => {
  console.log("🔍 Looking for receiverId:", receiverId);
  console.log("📋 Current userSocketMap:", userSocketMap);
  console.log("📡 Found socketId:", userSocketMap[receiverId]);
  return userSocketMap[receiverId];
};

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;

  if (userId && userId !== "undefined") {
    userSocketMap[userId] = socket.id;
    console.log(
      `✅ User Connected: UserId = ${userId}, SocketId = ${socket.id}`
    );
    console.log("📋 Current Online Users:", Object.keys(userSocketMap));
  }

  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    if (userId && userId !== "undefined") {
      console.log(`❌ User Disconnected: UserId = ${userId}`);
      delete userSocketMap[userId];
      console.log("📋 Remaining Online Users:", Object.keys(userSocketMap));
    }
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

export { app, server, io };
