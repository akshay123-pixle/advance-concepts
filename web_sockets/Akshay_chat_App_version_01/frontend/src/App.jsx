import React, { useMemo, useEffect, useState } from "react";
import io from "socket.io-client";
import "./App.css";

export default function App() {
  const socket = useMemo(() => io("http://localhost:5000"), []);

  //This line automatically initiates a WebSocket connection

  //state

  const [socketId, setSocketId] = useState("");

  const [username, setUsername] = useState("");

  const [onlineUsers, setOnlineusers] = useState({});

  const [getChat, setGetChat] = useState("");

  const [chatReply, setChatReply] = useState([]);

  const [getType, setGetType] = useState("");

  const [room, setRoom] = useState("");
  const [groupMessage, setGroupMessage] = useState("");
  const [groupMsg, setGroupMsg] = useState([]);

  useEffect(() => {
    socket.on("user_connected", (data) => {
      setSocketId(data);
    });

    socket.on("online_users", (users) => {
      setOnlineusers((prev) => ({ ...prev, ...users }));
    });

    socket.on("send_chat", ({ user, chat }) => {
      setChatReply((prev) => [...prev, `${user}: ${chat}`]);
    });

    socket.on("receive_group_message", (data) => {
      setGroupMsg((prev) => [...prev, `${data.user}: ${data.groupMessage}`]);
      console.log("groups1", data);
      console.log("groups2", groupMsg);
      setRoom("");
      setGroupMessage("");
    });

    socket.on("sending_typing", (data) => {
      setGetType(`${data} is typing .....`);
      setTimeout(() => {
        setGetType("");
      }, 1000);
    });

    return () => {
      socket.off("disconnect");
    };
  }, []);

  const handleUsername = () => {
    socket.emit("receive_username", username);
    setUsername("");
  };

  const handleType = () => {
    socket.emit("typing", socketId);
  };

  const handleChat = () => {
    socket.emit("receive_message", getChat);
    setGetChat("");
  };

  const handleGroupMessages = () => {
    console.log(room, groupMessage);

    socket.emit("group_message", room, groupMessage);
  };

  return (
    <div>
      <h3>Chat App</h3>
      <h3>ID :{socketId}</h3>

      {/*username :01 */}

      <div>
        <h3>Username</h3>
        <input
          type="text"
          placeholder="enter the username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={handleUsername}>Send</button>
      </div>

      {/* chat 02 */}
      <br />
      <br />
      <br />
      <br />
      <div>
        <h3>chat </h3>
        {chatReply?.map((u, v) => (
          <p key={v}>{u}</p>
        ))}
        <br />
        <br />
        {getType}
        <input
          type="text"
          placeholder="type a message"
          value={getChat}
          onChange={(e) => setGetChat(e.target.value)}
          onKeyDown={handleType}
        />
        <button onClick={handleChat}>send</button>
      </div>

      {/* group chat with a room */}

      <div>
        {Object.entries(groupMsg)?.map(([key, value]) => (
          <p key={key}>{value}</p>
        ))}
        <h1>Group chat</h1>

        <input
          type="text"
          placeholder="enter the room name"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        />
        <button>Joined room</button>

        <br />
        <br />
        <input
          type="text"
          placeholder="enter the group message"
          value={groupMessage}
          onChange={(e) => setGroupMessage(e.target.value)}
        />
        <button onClick={handleGroupMessages}>send</button>
      </div>

      {/* online users */}
      <h3>Online Users</h3>
      <ul>
        {Object.entries(onlineUsers)?.map(([key, value]) => (
          <li key={key}>
            The <span style={{ backgroundColor: "green" }}>{value} </span>is
            online
          </li>
        ))}
      </ul>
    </div>
  );
}
