import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
const server = http.createServer(app);
const PORT = 5000;

// Allow cross-origin requests
app.use(cors());

// Create Socket.IO server
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Track connected users (socket.id → username)
const onlineUsers = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send back their socket ID
  socket.emit("connected", socket.id);

  // Set username for this socket
  socket.on("set_username", (username) => {
    onlineUsers[socket.id] = username;
    io.emit("online_users", onlineUsers); // Broadcast updated user list
  });

  // Broadcast message to all users
  socket.on("send_message", (message) => {
    const sender = onlineUsers[socket.id] || "Anonymous";
    io.emit("receive_message", { message, sender });
  });

  // Typing event
  socket.on("typing", () => {
    const user = onlineUsers[socket.id];
    if (user) {
      socket.broadcast.emit("user_typing", user);
    }
  });

  // Join a room
  socket.on("join_room", (room) => {
    socket.join(room);
    socket.to(room).emit("receive_message", {
      message: `${onlineUsers[socket.id]} joined room: ${room}`,
      sender: "System",
    });
  });

  // Private message to a specific socket
  socket.on("private_message", ({ to, message }) => {
    const sender = onlineUsers[socket.id];
    io.to(to).emit("receive_private_message", {
      message,
      from: sender,
    });
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    delete onlineUsers[socket.id];
    io.emit("online_users", onlineUsers);
  });
});

server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
