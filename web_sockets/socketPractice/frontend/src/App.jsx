import { useEffect, useMemo, useState } from "react";
import "./App.css";
import io from "socket.io-client";

function App() {
  const [message, setMessage] = useState("");
  const [printMsg, setPrintMsg] = useState("");
  const [userId, setUserId] = useState("");

  const socket = useMemo(() => io("http://localhost:5000"), []);

  useEffect(() => {
    socket.on("connect", () => {
      console.log(`New user joined with ID at Frontend: ${socket.id}`);
    });

    socket.on("allJoined", (msg) => {
      console.log(msg);
    });

    socket.on("sendMsgFront", (msg) => {
      setPrintMsg(msg);
    });

    return () => {
      socket.off("connect");
      socket.off("allJoined");
      socket.off("sendMsgFront");
    };
  }, [socket]);

  const handleMessage = () => {
    if (message.trim() !== "") {
      socket.emit("sendMessage", message);
      setMessage("");
    }
  };

  const handleUser = () => {
    if (userId && message) {
      socket.emit("getId", userId, message);
    }
  };

  return (
    <>
      <div>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message"
        />
        <button onClick={handleMessage}>Send</button>

        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="Type a user ID"
        />
        <button type="button" onClick={handleUser}>
          Send to User
        </button>
      </div>
      <h2>Welcome to Chat App</h2>
      {printMsg && <h2>{printMsg}</h2>}
    </>
  );
}

export default App;
