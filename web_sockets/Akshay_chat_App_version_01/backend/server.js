import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import { log } from "console";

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
// { ZK9N5mSaNltPSrwiAAAN: 'akki', XxrUTdfZ6n0R1Nx2AAAL: 'makki' }
const onlineUsers = {};

io.on("connection", (socket) => {
  console.log("client connected with browser:", socket.id);
  socket.emit("user_connected", socket.id);

  socket.on("receive_username", (username) => {
    onlineUsers[socket.id] = username;
    io.emit("online_users", onlineUsers);
    console.log("onlineUsers", onlineUsers);
  });

  socket.on("receive_message", (chat) => {
    const user = onlineUsers[socket.id];
    io.emit("send_chat", { user, chat });
  });

  socket.on("typing", (data) => {
    socket.broadcast.emit("sending_typing", onlineUsers[socket.id]);
  });

  socket.on("group_message", (room, groupMessage) => {
    console.log(room, groupMessage);

    socket.join(room);
    const user = onlineUsers[socket.id];

    io.to(room).emit("receive_group_message", { user, groupMessage });
  });

  socket.on("disconnect", () => {
    console.log("client discconnected with browser:", socket.id);
    delete onlineUsers[socket.id];
  });
});

server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
