import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();

app.use(express.static("public"));
const server = createServer(app);
const io = new Server(server);

io.on("connection", (socket) => {
  console.log(`user connected to server at : ${socket.id}`);

  socket.on("message from client", (msg) => {
    console.log(`message from client :${msg}`);
    io.emit('response from server', msg);  // Emit response with event name matching the client listener
  });

  socket.on("disconnect", () => {
    console.log(`user disconnected from server at : ${socket.id}`);
  });
});

server.listen(3000, () => {
  console.log(`server listening at server PORT :3000`);
});
