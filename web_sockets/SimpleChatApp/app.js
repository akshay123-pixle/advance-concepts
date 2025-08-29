import { Socket } from "dgram";
import express from "express";
import http from "http";
import { Server } from "socket.io";
const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile("index.html");
});

io.on("connection", (client) => {
  console.log("Client connected", client.id);

  client.on("valueFromInput", (data) => {
    console.log(data);
    io.emit("MessageReturnFromServer",`${client.id}->> ${data}`)
  });


  client.on("roomName",(roomName)=>{
    if(roomName){
      io.to(roomName).emit(client.id)
    }
    
  })

  client.on("disconnect", () => {
    console.log("Client disconnected", client.id);
  });
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log("Server listeing at PORT", PORT);
});
