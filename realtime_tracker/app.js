const express =require("express")
const app=express()
const path = require('path');
const http=require('http')
const socketio=require('socket.io')
const server=http.createServer(app)
const io=socketio(server)
app.get('/',(req,res)=>{
    res.send("Hey")
})

app.set('view engine','ejs')
app.set(express.static(path.join(__dirname,"public")))

server.listen(3000,()=>{
    console.log("Server running at PORT ", 3000);
    
})