import express from "express";
import { Server } from "socket.io";
import http from "http";
import cors from "cors";

const app = express();
const PORT = 5000;
const server = http.createServer(app);

// Attach socket.io to the HTTP server
const io = new Server(server, {
  cors: {
    origin: "*", // Allow any frontend origin for now
    methods: ["GET", "POST"],
  },
});

// Enable CORS for Express routes (not needed for Socket.IO, but good practice)
app.use(cors());

io.on("connection", (socket) => {
  console.log(`New user joined with ID at backend: ${socket.id}`);

  // Send welcome message to everyone
//   io.emit("allJoined", `User connected: ${socket.id}`);

  // Handle incoming message from one client
  socket.on("sendMessage", (msg) => {
    console.log(`Received message: ${msg}`);
    // Broadcast message to all connected clients
    io.emit("sendMsgFront", msg); // NOTE: event name fixed from sendMegFront
  });

  // Handle direct message to specific user
  socket.on("getId", (id, message) => {
    console.log(`Sending message to ${id}: ${message}`);
    socket.to(id).emit("Hey", message);
  });

  // Optional: handle disconnection
  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log("Server running at:", PORT);
});
