import { io } from "socket.io-client";

// create connection
const socket = io("http://localhost:5000", {
  withCredentials: true,
});

// optional: debug
socket.on("connect", () => {
  console.log("Connected to socket server:", socket.id);
});

export default socket;
