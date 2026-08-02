import React, { useState, useEffect } from "react";
import { adminApi } from "../../utils/api";
import ConversationsList from "./ConversationsList";
import ConversationDetail from "./ConversationDetail";

const MessagesTab = ({ socket, getAdminToken }) => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingConversations, setLoadingConversations] = useState(true);
  const [error, setError] = useState(null);

  const fetchConversations = async (silent = false) => {
    try {
      if (!silent) {
        setLoadingConversations(true);
      }
      setError(null);
      const data = await adminApi.fetchConversations(getAdminToken());
      setConversations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching conversations:", err);
      setError(err.message);
      setConversations([]);
    } finally {
      if (!silent) {
        setLoadingConversations(false);
      }
    }
  };

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    // Polling fallback for environments where websocket events are unreliable.
    const interval = setInterval(() => {
      fetchConversations(true);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!socket) return;

    const refreshSelectedConversationIfNeeded = async (conversationId) => {
      if (!conversationId || selectedConversation?._id !== conversationId) {
        return;
      }
      try {
        const updatedConversation = await adminApi.fetchConversation(
          getAdminToken(),
          conversationId,
        );
        setSelectedConversation(updatedConversation);
      } catch (err) {
        console.error("Error refreshing selected conversation:", err);
      }
    };

    const handleNewMessage = (data) => {
      fetchConversations(true);
      refreshSelectedConversationIfNeeded(data?.conversationId);
    };

    const handleConversationUpdate = (data) => {
      fetchConversations(true);
      refreshSelectedConversationIfNeeded(data?.conversationId);
    };

    socket.on("new_message", handleNewMessage);
    socket.on("conversation_updated", handleConversationUpdate);

    return () => {
      socket.off("new_message", handleNewMessage);
      socket.off("conversation_updated", handleConversationUpdate);
    };
  }, [socket, selectedConversation, getAdminToken]);

  const handleSelectConversation = async (conversationId) => {
    try {
      setError(null);
      const data = await adminApi.fetchConversation(
        getAdminToken(),
        conversationId,
      );
      setSelectedConversation(data);

      await adminApi.markConversationAsRead(getAdminToken(), conversationId);
      fetchConversations(true);
    } catch (err) {
      console.error("Error fetching conversation:", err);
      setError(err.message || "Failed to load conversation");
    }
  };

  const handleSendReply = async () => {
    if (!replyMessage.trim() || !selectedConversation) return;

    setIsLoading(true);
    setError(null);
    try {
      const success = await adminApi.sendReply(
        getAdminToken(),
        selectedConversation._id,
        replyMessage,
      );

      if (success) {
        setReplyMessage("");
        const updatedConversation = await adminApi.fetchConversation(
          getAdminToken(),
          selectedConversation._id,
        );
        setSelectedConversation(updatedConversation);
        fetchConversations(true);
      }
    } catch (err) {
      console.error("Error sending reply:", err);
      setError(err.message || "Failed to send reply");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <ConversationsList
        conversations={conversations}
        selectedConversation={selectedConversation}
        onSelectConversation={handleSelectConversation}
        loading={loadingConversations}
        error={error}
        onRefresh={fetchConversations}
      />
      <ConversationDetail
        conversation={selectedConversation}
        replyMessage={replyMessage}
        onReplyChange={(e) => setReplyMessage(e.target.value)}
        onSendReply={handleSendReply}
        isLoading={isLoading}
      />
    </div>
  );
};

export default MessagesTab;
