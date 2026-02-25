import React from "react";
import { MessageSquare, FolderOpen, Briefcase, Award } from "lucide-react";
const TabNavigation = ({ activeTab, setActiveTab }) => {
  const activeClassMap = {
    blue: "border-blue-500 text-blue-400",
    green: "border-green-500 text-green-400",
    purple: "border-purple-500 text-purple-400",
    yellow: "border-yellow-500 text-yellow-400",
  };
  const tabs = [
    { id: "messages", name: "Messages", icon: MessageSquare, color: "blue" },
    { id: "projects", name: "Projects", icon: FolderOpen, color: "green" },
    { id: "experience", name: "Experience", icon: Briefcase, color: "purple" },
    { id: "achievements", name: "Achievements", icon: Award, color: "yellow" },
  ];
  return (
    <div className="border-b border-gray-700/50">
      {" "}
      <nav className="flex space-x-8 px-6 overflow-x-auto">
        {" "}
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab.id ? activeClassMap[tab.color] : "border-transparent text-gray-400 hover:text-gray-300"}`}
          >
            {" "}
            <tab.icon size={18} /> {tab.name}{" "}
          </button>
        ))}{" "}
      </nav>{" "}
    </div>
  );
};
export default TabNavigation;
