import React, { useEffect, useMemo, useState } from "react";
import io from "socket.io-client";

export default function App() {
  const socket = useMemo(() => io("http://localhost:5000"), []);

  // STATE
  const [socketId, setSocketId] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [typing, setTyping] = useState("");
  const [onlineUsers, setOnlineUsers] = useState({});
  const [room, setRoom] = useState("");
  const [privateTo, setPrivateTo] = useState("");
  const [privateMessage, setPrivateMessage] = useState("");
  const [privateChat, setPrivateChat] = useState([]);

  

  // SOCKET EVENTS
  useEffect(() => {
    socket.on("connected", (id) => setSocketId(id));

    socket.on("online_users", (users) => setOnlineUsers(users));

    socket.on("receive_message", ({ message, sender }) => {
      setChat((prev) => [...prev, `${sender}: ${message}`]);
    });

    socket.on("user_typing", (user) => {
      setTyping(`${user} is typing...`);
      setTimeout(() => setTyping(""), 1000);
    });

    socket.on("receive_private_message", ({ message, from }) => {
      setPrivateChat((prev) => [...prev, `From ${from}: ${message}`]);
    });

    return () => socket.disconnect();
  }, [socket]);

  // SEND FUNCTIONS
  const handleSetUsername = () => {
    socket.emit("set_username", username);
    setUsername("")
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      socket.emit("send_message", message);
      setChat((prev) => [...prev, `You: ${message}`]);
      setMessage("");
    }
  };

  const handleTyping = () => {
    socket.emit("typing");
  };

  const handleJoinRoom = () => {
    socket.emit("join_room", room);
    setRoom("")
  };

  const handlePrivateMessage = () => {
    if (privateTo && privateMessage) {
      socket.emit("private_message", {
        to: privateTo,
        message: privateMessage,
      });
      setPrivateChat((prev) => [...prev, `To ${privateTo}: ${privateMessage}`]);
      setPrivateMessage("");
    }
  };

  // RENDER UI
  return (
    <div style={{ padding: 20 }}>
      <h2>Socket.IO Chat</h2>
      <p><strong>Your Socket ID:</strong> {socketId}</p>

      {/* Username */}
      <input
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleSetUsername}>Set Username</button>

      {/* Chat Section */}
      <h3>Chat</h3>
      {chat.map((c, i) => <p key={i}>{c}</p>)}
      <p style={{ color: "gray" }}>{typing}</p>
      <input
        value={message}
        placeholder="Type a message"
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleTyping}
      />
      <button onClick={handleSendMessage}>Send</button>

      {/* Room Join */}
      <h3>Join Room</h3>
      <input
        value={room}
        placeholder="Room name"
        onChange={(e) => setRoom(e.target.value)}
      />
      <button onClick={handleJoinRoom}>Join Room</button>

      {/* Private Messaging */}
      <h3>Private Message</h3>
      <input
        placeholder="Recipient socket ID"
        value={privateTo}
        onChange={(e) => setPrivateTo(e.target.value)}
      />
      <input
        placeholder="Private message"
        value={privateMessage}
        onChange={(e) => setPrivateMessage(e.target.value)}
      />
      <button onClick={handlePrivateMessage}>Send Private</button>

      {/* Private Chat */}
      <h4>Private Chat</h4>
      {privateChat.map((msg, i) => <p key={i}>{msg}</p>)}

      {/* Online Users */}
      <h3>Online Users</h3>
      <ul>
        {Object.entries(onlineUsers).map(([id, name]) => (
          <li key={id}>{name} ({id})</li>
        ))}
      </ul>
    </div>
  );
}
