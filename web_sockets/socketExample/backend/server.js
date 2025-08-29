import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import cors from "cors";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const app = express();
const server = createServer(app);
const secretKey = "yyqabaaaaaa";

app.use(cors()); // Use the cors middleware
app.use(cookieParser()); // Add cookie parser middleware

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.get("/login", (req, res) => {
  const token = jwt.sign({ _id: "aaaa9a999a" }, secretKey); // Generate JWT token
  res.cookie("token", token, { // Set the token as a cookie
    httpOnly: true,
    secure: false, // Set to 'true' for production if using HTTPS
    sameSite: "None", // Set to 'Strict' or 'Lax' if required
  });
  res.status(200).send("Logged in successfully");
});

const user = false;
app.use((socket, next) => { // Check if the user is authenticated before connecting the socket
  if (user) next();
});

io.use((socket, next) => { // JWT authentication middleware for socket connections
  const token = socket.handshake.headers.cookie?.split('=')[1]; // Extract token from cookie
  if (!token) {
    return next(new Error("Authentication error"));
  }

  jwt.verify(token, secretKey, (err, decoded) => { // Validate the token
    if (err) {
      return next(new Error("Authentication error"));
    }
    socket.user = decoded; // Attach the decoded user info to the socket
    next();
  });
});

io.on("connection", (socket) => {
  console.log("User connected id:", socket.id);

  // Show decoded user info
  console.log("Authenticated user:", socket.user);

  socket.on("message", ({ message, room }) => { // Message from client to server
    console.log("message from client: ", { message, room });
    socket.to(room).emit("return", { message, room }); // Send message to the specific room member
  });

  socket.on("join-room", (room) => { // Join a room based on room name (socket id)
    socket.join(room); // Join the specified room
    console.log(`User joined room ${room}`);
  });

  socket.on("disconnect", () => { // Cleanup on disconnect
    console.log("User disconnected id:", socket.id);
  });
});

app.get("/", (req, res) => {
  res.send("Hello world");
});

server.listen(3000, () => {
  console.log(`server running at PORT http://localhost:3000/`);
});
