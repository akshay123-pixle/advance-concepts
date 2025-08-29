import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
app.use(express.static("public")); // Serve static files in the 'public' directory
const server = createServer(app);
const io = new Server(server);

io.on("connection", (socket) => {
  console.log("connected to server", socket.id);

  // Listen for 'message from client' event
  socket.on("message from client", (msg) => {
    console.log("message from client:", msg);

    // Emit the message back to the client with the event name 'from server'
    socket.emit("from server", msg);
  });

  // Handle disconnection from the client
  socket.on("disconnect", () => {
    console.log("disconnected from server", socket.id);
  });
});

server.listen(3000, () => {
  console.log("server running at port 3000");
});
