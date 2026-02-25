import React, { useState, useEffect } from "react";
import { Plus, RefreshCw, Award } from "lucide-react";
import { adminApi } from "../../utils/api";
import AchievementCard from "./AchievementCard";
import AchievementForm from "./AchievementForm";
const AchievementTab = ({ getAdminToken }) => {
  const [achievements, setAchievements] = useState([]);
  const [editingAchievement, setEditingAchievement] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchAchievements();
  }, []);
  const fetchAchievements = async () => {
    try {
      setLoading(true);
      const data = await adminApi.fetchAchievements(getAdminToken());
      setAchievements(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching achievements:", error);
      setAchievements([]);
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (achievementId) => {
    if (window.confirm("Are you sure you want to delete this achievement?")) {
      try {
        await adminApi.deleteAchievement(getAdminToken(), achievementId);
        fetchAchievements();
      } catch (error) {
        console.error("Error deleting achievement:", error);
      }
    }
  };
  const handleEdit = (achievement) => {
    setEditingAchievement(achievement);
    setShowForm(true);
  };
  const handleFormSave = () => {
    setShowForm(false);
    setEditingAchievement(null);
    fetchAchievements();
  };
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingAchievement(null);
  };
  return (
    <div>
      {" "}
      <div className="flex items-center justify-between mb-6">
        {" "}
        <h3 className="text-xl font-bold text-white">
          Manage Achievements
        </h3>{" "}
        <button
          onClick={() => {
            setEditingAchievement(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
        >
          {" "}
          <Plus size={18} /> Add Achievement{" "}
        </button>{" "}
      </div>{" "}
      {showForm && (
        <AchievementForm
          achievement={editingAchievement}
          onSave={handleFormSave}
          onCancel={handleFormCancel}
          getAdminToken={getAdminToken}
        />
      )}{" "}
      {loading ? (
        <div className="flex justify-center items-center py-12">
          {" "}
          <RefreshCw size={24} className="text-blue-400 animate-spin" />{" "}
          <span className="ml-2 text-gray-400">
            Loading achievements...
          </span>{" "}
        </div>
      ) : (
        <div className="space-y-4">
          {" "}
          {achievements.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              {" "}
              <Award size={48} className="mx-auto mb-4 opacity-50" />{" "}
              <p className="text-lg">No achievements found</p>{" "}
              <p className="text-sm">
                Add your first achievement from dashboard
              </p>{" "}
            </div>
          ) : (
            achievements.map((achievement) => (
              <AchievementCard
                key={achievement._id}
                achievement={achievement}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}{" "}
        </div>
      )}{" "}
    </div>
  );
};
export default AchievementTab;
