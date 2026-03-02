import React, { useEffect, useRef, useState } from "react";
import style from "./style/chat.module.css";
import { io } from "socket.io-client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faVideo } from "@fortawesome/free-solid-svg-icons";
import Videocall from "./videocall";

const SOCKET_URL = "http://localhost:5000";

function Chat({ details, open, setOpen }) {
  const myId = localStorage.getItem("userId");

  const socketRef = useRef(null); // 🔥 important
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [videocall, setVideocall] = useState(false);

  // 🔹 Create socket connection ONCE
  useEffect(() => {
    if (!myId) return;

    socketRef.current = io(SOCKET_URL, {
      withCredentials: true,
    });

    socketRef.current.on("connect", () => {
      console.log("Connected:", socketRef.current.id);
      socketRef.current.emit("addUser", myId); // ✅ register user
    });

    // 🔹 Receive message
    socketRef.current.on("receiveMessage", ({ senderId, message }) => {
      setMessages((prev) => [
        ...prev,
        { text: message, type: "received", senderId },
      ]);
    });

    // 🔻 Cleanup (VERY IMPORTANT)
    return () => {
      socketRef.current.disconnect();
    };
  }, [myId]);

  // 🔹 Send message
  const sendMessage = () => {
    if (!input.trim() || !socketRef.current) return;

    const msg = {
      senderId: myId,
      receiverId: details.main_id,
      message: input,
    };

    socketRef.current.emit("sendMessage", msg);

    setMessages((prev) => [
      ...prev,
      { text: input, type: "sent" },
    ]);

    setInput("");
  };

  return (
    <>
      <div className={style.chat}>
        {/* HEADER */}
        <div className={style.chat_header}>
          <div className={style.chat_header_left}>
            <p onClick={() => setOpen(false)}>X</p>
            <img
              src={
                details?.avatar
                  ? `${process.env.REACT_APP_API_URL}${details.avatar}`
                  : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
              }
              alt="profile"
              className={style.chat_avater}
            />
            <div>
              <p>{details.username}</p>
              <span className={style.status}>Online</span>
            </div>
          </div>

          <div className={style.chat_header_right}>
            <FontAwesomeIcon icon={faVideo} onClick={() => setVideocall(true)} />
            <FontAwesomeIcon icon={faPhone} />
          </div>
        </div>

        {/* BODY */}
        <div className={style.chat_body}>
          {messages.map((msg, i) => (
            <div
              key={i}
              className={
                msg.type === "sent"
                  ? style.sent_message
                  : style.received_message
              }
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className={style.chat_input}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>

      {videocall && (
        <Videocall
          open={videocall}
          setopen={setVideocall}
          details={details}
        />
      )}
    </>
  );
}

export default Chat;
