import React from "react";
import { MessageSquare, RefreshCw } from "lucide-react";
const ConversationsList = ({
  conversations,
  selectedConversation,
  onSelectConversation,
  loading,
  error,
  onRefresh,
}) => {
  const conversationsToRender = Array.isArray(conversations)
    ? conversations
    : [];
  return (
    <div className="lg:col-span-1">
      {" "}
      <div className="flex items-center justify-between mb-4">
        {" "}
        <h3 className="text-lg font-semibold text-white">Conversations</h3>{" "}
        <div className="flex items-center gap-2">
          {" "}
          <span className="text-gray-400 text-sm">
            {conversationsToRender.length} total
          </span>{" "}
          <button
            onClick={onRefresh}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
          >
            {" "}
            <RefreshCw size={14} className="text-gray-400" />{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      {loading ? (
        <div className="flex justify-center items-center py-8">
          {" "}
          <RefreshCw size={24} className="text-blue-400 animate-spin" />{" "}
          <span className="ml-2 text-gray-400">
            Loading conversations...
          </span>{" "}
        </div>
      ) : error ? (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
          {" "}
          <p className="text-red-400 text-sm mb-2">
            Error loading conversations
          </p>{" "}
          <button
            onClick={onRefresh}
            className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded transition-colors"
          >
            {" "}
            Retry{" "}
          </button>{" "}
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {" "}
          {conversationsToRender.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              {" "}
              <MessageSquare
                size={32}
                className="mx-auto mb-2 opacity-50"
              />{" "}
              <p>No conversations found</p>{" "}
            </div>
          ) : (
            conversationsToRender.map((conversation) => (
              <div
                key={conversation._id}
                onClick={() => onSelectConversation(conversation._id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedConversation?._id === conversation._id ? "border-blue-500 bg-blue-500/10" : "border-gray-700/50 bg-gray-700/20 hover:bg-gray-700/30"}`}
              >
                {" "}
                <div className="flex items-center justify-between mb-2">
                  {" "}
                  <h4 className="font-semibold text-white">
                    {conversation.name}
                  </h4>{" "}
                  <span className="text-xs text-gray-400">
                    {" "}
                    {new Date(conversation.updatedAt).toLocaleDateString()}{" "}
                  </span>{" "}
                </div>{" "}
                <p className="text-gray-400 text-sm truncate">
                  {conversation.email}
                </p>{" "}
                <div className="flex items-center justify-between mt-2">
                  {" "}
                  <span className="text-xs text-blue-400">
                    {" "}
                    {conversation.messageCount || 0} messages{" "}
                  </span>{" "}
                  {conversation.unreadCount > 0 && (
                    <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                      {" "}
                      {conversation.unreadCount} new{" "}
                    </span>
                  )}{" "}
                </div>{" "}
              </div>
            ))
          )}{" "}
        </div>
      )}{" "}
    </div>
  );
};
export default ConversationsList;
