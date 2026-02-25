import React from "react";
import { MessageSquare, Send, RefreshCw } from "lucide-react";
const ConversationDetail = ({
  conversation,
  replyMessage,
  onReplyChange,
  onSendReply,
  isLoading,
}) => {
  if (!conversation) {
    return (
      <div className="lg:col-span-2">
        {" "}
        <div className="bg-gray-700/20 rounded-2xl border border-gray-700/50 p-12 text-center">
          {" "}
          <MessageSquare
            className="mx-auto text-gray-400 mb-4"
            size={48}
          />{" "}
          <h3 className="text-lg font-semibold text-gray-400 mb-2">
            No Conversation Selected
          </h3>{" "}
          <p className="text-gray-500">
            Select a conversation from the list to view messages
          </p>{" "}
        </div>{" "}
      </div>
    );
  }
  return (
    <div className="lg:col-span-2">
      {" "}
      <div className="bg-gray-700/20 rounded-2xl border border-gray-700/50 p-6">
        {" "}
        <div className="flex items-center justify-between mb-6">
          {" "}
          <div>
            {" "}
            <h3 className="text-xl font-bold text-white">
              {conversation.name}
            </h3>{" "}
            <p className="text-gray-400">{conversation.email}</p>{" "}
          </div>{" "}
          <div className="text-right">
            {" "}
            <p className="text-sm text-gray-400">
              {" "}
              Started:{" "}
              {new Date(conversation.createdAt).toLocaleDateString()}{" "}
            </p>{" "}
            <p className="text-sm text-gray-400">
              {" "}
              Last: {new Date(conversation.updatedAt).toLocaleDateString()}{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        {/* Messages */}{" "}
        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
          {" "}
          {Array.isArray(conversation.messages) &&
          conversation.messages.length > 0 ? (
            conversation.messages.map((message) => (
              <div
                key={message._id}
                className={`flex ${message.sender === "admin" ? "justify-end" : "justify-start"}`}
              >
                {" "}
                <div
                  className={`max-w-md px-4 py-2 rounded-2xl ${message.sender === "admin" ? "bg-blue-500 text-white rounded-br-none" : "bg-gray-600 text-white rounded-bl-none"}`}
                >
                  {" "}
                  <p className="text-sm">{message.message}</p>{" "}
                  <p className="text-xs opacity-75 mt-1">
                    {" "}
                    {new Date(message.timestamp).toLocaleTimeString()}{" "}
                  </p>{" "}
                </div>{" "}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400">
              {" "}
              <MessageSquare
                size={24}
                className="mx-auto mb-2 opacity-50"
              />{" "}
              <p>No messages in this conversation</p>{" "}
            </div>
          )}{" "}
        </div>{" "}
        {/* Reply Form */}{" "}
        <div className="border-t border-gray-700/50 pt-4">
          {" "}
          <textarea
            value={replyMessage}
            onChange={onReplyChange}
            placeholder="Type your reply..."
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all mb-3"
            rows="3"
          />{" "}
          <button
            onClick={onSendReply}
            disabled={!replyMessage.trim() || isLoading}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 text-white font-semibold rounded-xl transition-colors"
          >
            {" "}
            {isLoading ? (
              <>
                {" "}
                <RefreshCw size={18} className="animate-spin" /> Sending...{" "}
              </>
            ) : (
              <>
                {" "}
                <Send size={18} /> Send Reply{" "}
              </>
            )}{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default ConversationDetail;
