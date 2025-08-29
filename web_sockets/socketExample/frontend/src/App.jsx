import React, { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";

const App = () => {
  const socket = useMemo(() => io("http://localhost:3000"), []);
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("");
  const [socketId, setSocketId] = useState("");
  const [userMessage, setUsermessage] = useState([]);
  const [roomName,setRoomName]=useState("")

  const handleForm = (e) => {
    e.preventDefault();
    // console.log(message);
    setMessage("");
    setRoom("")

    socket.emit("message", {message,room});
 
  };

  const roomHandler = (e) => {
    e.preventDefault();
    if (roomName) {
      socket.emit('join-room', roomName);  // Emit the join-room event with the room name
      setRoomName(""); // Clear room name after emitting
    } else {
      console.log("Please provide a room name");
    }
  };
  
  useEffect(() => {
    socket.on("connect", () => {
      setSocketId(socket.id)
      console.log("connected");
      console.log("id :", socket.id);
    });
    socket.on('return', (a) => {
      console.log(a); // Log the received data
      setUsermessage((prevMessages) => [...prevMessages, a.message]);
    });
    

    socket.on("welcome", (msg) => {
      console.log("message from server : ", msg);
    });

    return () => {
      // Cleanup: disconnect the socket on component unmount

      socket.disconnect();
    };
  }, []);
  console.log(userMessage);
  

  return (
    <div>

      <h1>
        {socketId}
      </h1>
      <h1>Socket.IO Chat App</h1>
      <form onSubmit={roomHandler}>
        <input
          type="text"
          placeholder="room ..."
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
      <form onSubmit={handleForm}>
        <input
          type="text"
          placeholder="message ..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>

      <form onSubmit={handleForm}>
        <input
          type="text"
          placeholder="room ..."
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>


      <p>Messages :</p>

      {userMessage.map((message,index)=>(
        <p key={index}>{message}</p>
      ))}
    </div>
  );
};

export default App;
