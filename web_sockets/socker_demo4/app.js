import { log } from "console";
import express from "express";
import http from "http";
import { Server as socketio } from "socket.io"; // Correct import

const app = express();
const server = http.createServer(app);
const io = new socketio(server); // Create the socket instance
app.use(express.static('public'));

app.get("/", (req, res) => {
  res.send("public/index.html");
});



io.on("connection", (socket) => {
    console.log("User connected", socket.id);
  
    // Event to join a room
    socket.on("joinRoom", (roomName) => {
      socket.join(roomName); // Join the specified room
      console.log(`User ${socket.id} joined room: ${roomName}`);
      socket.emit("roomJoined", `You joined room: ${roomName}`);
    });
  
    // Event to leave a room
    socket.on("leaveRoom", (roomName) => {
      socket.leave(roomName); // Leave the specified room
      console.log(`User ${socket.id} left room: ${roomName}`);
      socket.emit("roomLeft", `You left room: ${roomName}`);
    });
  
    // Event to send a message to a room
    socket.on("sendMessage", ({ roomName, message }) => {
      console.log(`Message from ${socket.id} in room ${roomName}: ${message}`);
      io.to(roomName).emit("newMessage", { sender: socket.id, message }); // Send to everyone in the room
    });
  
    // Event when a user disconnects
    socket.on("disconnect", () => {
      console.log("User disconnected", socket.id);
    });
  });

const PORT = 3000;
server.listen(PORT, () => {
  console.log("Server listening at port", PORT);
});
