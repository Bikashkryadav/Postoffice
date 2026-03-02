import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhoneSlash, faMicrophone, faVideo } from "@fortawesome/free-solid-svg-icons";
import io from "socket.io-client";
import style from "./style/videocall.module.css";

const socket = io("http://localhost:5000");

const ICE_SERVERS = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

function Videocall({ open, setopen, details }) {
  const localVideo = useRef();
  const remoteVideo = useRef();
  const pc = useRef(null);
  const localStream = useRef(null);

  const [remoteSocketId, setRemoteSocketId] = useState(null);

  useEffect(() => {
    if (!open) return;

    pc.current = new RTCPeerConnection(ICE_SERVERS);

    pc.current.onicecandidate = (e) => {
      if (e.candidate) {
        socket.emit("webrtc-ice", {
          to: remoteSocketId,
          candidate: e.candidate,
        });
      }
    };

    pc.current.ontrack = (e) => {
      remoteVideo.current.srcObject = e.streams[0];
    };

    startCamera();

    socket.on("webrtc-offer", async ({ offer }) => {
      await pc.current.setRemoteDescription(offer);
      const answer = await pc.current.createAnswer();
      await pc.current.setLocalDescription(answer);

      socket.emit("webrtc-answer", {
        to: remoteSocketId,
        answer,
      });
    });

    socket.on("webrtc-answer", async ({ answer }) => {
      await pc.current.setRemoteDescription(answer);
    });

    socket.on("webrtc-ice", ({ candidate }) => {
      pc.current.addIceCandidate(candidate);
    });

    return () => endCall();
  }, [open]);

  const startCamera = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });

    localStream.current = stream;

    // ✅ SAFETY CHECK
    if (localVideo.current) {
      localVideo.current.srcObject = stream;
    }

    stream.getTracks().forEach((track) =>
      pc.current.addTrack(track, stream)
    );

  } catch (error) {
    console.error("Camera error:", error);
  }
};


  const startCall = async (socketId) => {
    setRemoteSocketId(socketId);
    const offer = await pc.current.createOffer();
    await pc.current.setLocalDescription(offer);

    socket.emit("webrtc-offer", {
      to: socketId,
      offer,
    });
  };

  const endCall = () => {
    localStream.current?.getTracks().forEach((t) => t.stop());
    pc.current?.close();
    setopen(false);
  };

  if (!open) return null;

  return (
    <div className={style.container}>
      <video ref={localVideo} autoPlay muted />
      <video ref={remoteVideo} autoPlay />

      <div className={style.controls}>
        <button onClick={endCall}>
          <FontAwesomeIcon icon={faPhoneSlash} />
        </button>
        <button>
          <FontAwesomeIcon icon={faMicrophone} />
        </button>
        <button>
          <FontAwesomeIcon icon={faVideo} />
        </button>
      </div>
    </div>
  );
}

export default Videocall;
