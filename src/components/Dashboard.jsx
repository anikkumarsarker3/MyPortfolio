import React, { useState, useEffect } from "react";
import CustomCursor from "./Custom-Cursor/CustomCursor";
import { useAdminAuth } from "./hooks/useAdminAuth";
import DashboardHeader from "./components/DashboardHeader";
import StatsGrid from "./components/StatsGrid";
import TabNavigation from "./components/TabNavigation";
import MessagesTab from "./components/messages/MessagesTab";
import ExperienceTab from "./components/experience/ExperienceTab";
import ProjectsTab from "./components/projects/ProjectsTab";
import AchievementTab from "./components/achievement/AchievementTab";
import { useSocket } from "./hooks/useSocket";
import { adminApi } from "./utils/api";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("messages");
  const [stats, setStats] = useState({
    totalMessages: 0,
    unreadMessages: 0,
    totalProjects: 0,
    totalExperience: 0,
    totalAchievements: 0,
  });

  const { getAdminToken, handleLogout, handleBackToHome } = useAdminAuth();

  const fetchStats = async () => {
    try {
      const data = await adminApi.fetchStats(getAdminToken());
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const socket = useSocket(
    () => {
      fetchStats();
    },
    () => {
      fetchStats();
    },
  );

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <CustomCursor />

      <DashboardHeader
        onBackToHome={handleBackToHome}
        onLogout={handleLogout}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsGrid stats={stats} />

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50">
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

          <div className="p-6">
            {activeTab === "messages" && (
              <MessagesTab socket={socket} getAdminToken={getAdminToken} />
            )}
            {activeTab === "projects" && (
              <ProjectsTab getAdminToken={getAdminToken} />
            )}
            {activeTab === "experience" && (
              <ExperienceTab getAdminToken={getAdminToken} />
            )}
            {activeTab === "achievements" && (
              <AchievementTab getAdminToken={getAdminToken} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
