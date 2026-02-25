import React from "react";
import {
  MessageSquare,
  Mail,
  FolderOpen,
  Briefcase,
  Award,
} from "lucide-react";
import StatCard from "./StatCard";
const StatsGrid = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
      {" "}
      <StatCard
        title="Total Messages"
        value={stats.totalMessages}
        icon={MessageSquare}
        color="blue"
      />{" "}
      <StatCard
        title="Unread Messages"
        value={stats.unreadMessages}
        icon={Mail}
        color="red"
      />{" "}
      <StatCard
        title="Projects"
        value={stats.totalProjects}
        icon={FolderOpen}
        color="green"
      />{" "}
      <StatCard
        title="Experience Items"
        value={stats.totalExperience}
        icon={Briefcase}
        color="purple"
      />{" "}
      <StatCard
        title="Achievements"
        value={stats.totalAchievements}
        icon={Award}
        color="yellow"
      />{" "}
    </div>
  );
};
export default StatsGrid;
