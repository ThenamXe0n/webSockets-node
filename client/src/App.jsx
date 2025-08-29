import { useEffect } from "react";
import "./App.css";
import socket from "./socket.js";
import { useState } from "react";

function App() {
  const userId = sessionStorage.getItem("userId") ?? "guest user";

  const [activeUsers, setActiveUsers] = useState([]);
  const headingStyle = {
    textAlign: "center",
    fontWeight: "bold",
    textSize: "3rem",
    color: "blue",
  };

  useEffect(() => {
    const userId = sessionStorage.getItem("userId") ?? "guest user";
    if (!userId) {
      return;
    }
    socket.on("connect", () => {
      socket.emit("register", userId);
    });
    socket.on("online", (users) => setActiveUsers(users));
    socket.on("privateMessage", (msg) => {
      alert(`message : ${msg} `);
    });
  }, []);

  const sendMessage = (details) => {
    socket.emit("privatemessage", details);
  };

  return (
    <>
      <h1 style={headingStyle}>Welcome to Socket</h1>
      <h3>Active user list</h3>
      <ul>
        {activeUsers?.map((item, idx) => (
          <li className={`${item === userId && "activeUser"}`} key={idx}>
            {item}
            <button
              onClick={() => sendMessage({ to: item, message: "hellow" })}
            >
              send message
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
