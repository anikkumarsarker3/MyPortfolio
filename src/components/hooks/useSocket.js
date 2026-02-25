import { useState, useEffect } from "react";
import io from "socket.io-client";
import { SOCKET_URL } from "../utils/api";
export const useSocket = (onNewMessage, onConversationUpdate) => {
  const [socket, setSocket] = useState(null);
  useEffect(() => {
    const newSocket = io(SOCKET_URL, { transports: ["websocket", "polling"] });
    newSocket.on("connect", () => {
      console.log("✅ Admin connected to server");
    });
    newSocket.on("new_message", (data) => {
      if (onNewMessage) onNewMessage(data);
    });
    newSocket.on("conversation_updated", (data) => {
      if (onConversationUpdate) onConversationUpdate(data);
    });
    setSocket(newSocket);
    return () => {
      newSocket.close();
    };
  }, []);
  return socket;
};
