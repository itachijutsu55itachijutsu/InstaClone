/* global process */

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import postRoute from "./routes/post.route.js";
import messageRoute from "./routes/message.route.js";
import { app, server } from "./socket/socket.js";
import path from "path";

// 🔴 FIX: explicitly point to backend .env
dotenv.config({ path: "./backend/.env" });

const PORT = process.env.PORT || 3000;

const __dirname = path.resolve();

console.log(__dirname);

app.get("/", function (_, res) {
  return res.status(200).json({
    message: "I am coming from backend",
    success: true,
  });
});

//middleware
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
};

app.use(cors(corsOptions));

//yha per apni api aengi
app.use("/api/v2/user", userRoute);
app.use("/api/v2/post", postRoute);
app.use("/api/v2/message", messageRoute);

app.use(express.static(path.join(__dirname, "./frontend/dist")));
app.get(/.*/, (req, res) => {
  res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
});

server.listen(PORT, () => {
  connectDB();
  console.log(`Server listening at port ${PORT}`);
});
