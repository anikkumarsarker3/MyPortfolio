import { useState, useEffect, useRef } from "react";
import io from "socket.io-client";
import { SOCKET_URL } from "../utils/api";
export const useSocket = (onNewMessage, onConversationUpdate) => {
  const [socket, setSocket] = useState(null);
  const callbacksRef = useRef({ onNewMessage, onConversationUpdate });

  useEffect(() => {
    callbacksRef.current = { onNewMessage, onConversationUpdate };
  }, [onNewMessage, onConversationUpdate]);

  useEffect(() => {
    const newSocket = io(SOCKET_URL, {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 10000,
    });
    newSocket.on("connect", () => {
      console.log("✅ Admin connected to server");
      setSocket(newSocket);
    });
    newSocket.on("new_message", (data) => {
      callbacksRef.current.onNewMessage?.(data);
    });
    newSocket.on("conversation_updated", (data) => {
      callbacksRef.current.onConversationUpdate?.(data);
    });
    return () => {
      newSocket.close();
    };
  }, []);
  return socket;
};
