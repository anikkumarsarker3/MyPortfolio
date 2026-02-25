import React, { useState, useEffect } from "react";
import { adminApi } from "../../utils/api";
const AchievementForm = ({ achievement, onSave, onCancel, getAdminToken }) => {
  const [formData, setFormData] = useState({
    title: "",
    organization: "",
    year: "",
    description: "",
    driveLink: "",
    color: "from-blue-500 to-cyan-500",
  });
  const [submitError, setSubmitError] = useState("");
  useEffect(() => {
    if (achievement) {
      setFormData({
        title: achievement.title || "",
        organization: achievement.organization || "",
        year: achievement.year || "",
        description: achievement.description || "",
        driveLink: achievement.driveLink || "",
        color: achievement.color || "from-blue-500 to-cyan-500",
      });
    }
  }, [achievement]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    try {
      if (achievement?._id) {
        await adminApi.updateAchievement(
          getAdminToken(),
          achievement._id,
          formData,
        );
      } else {
        await adminApi.createAchievement(getAdminToken(), formData);
      }
      onSave();
    } catch (error) {
      console.error("Error saving achievement:", error);
      setSubmitError(
        error?.message || "Network error while saving achievement",
      );
    }
  };
  return (
    <div className="bg-gray-700/20 rounded-2xl border border-gray-700/50 p-6 mb-6">
      {" "}
      <h3 className="text-xl font-bold text-white mb-4">
        {" "}
        {achievement ? "Edit Achievement" : "Add New Achievement"}{" "}
      </h3>{" "}
      {submitError && (
        <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/15 p-3 text-sm text-red-300">
          {" "}
          {submitError}{" "}
        </div>
      )}{" "}
      <form onSubmit={handleSubmit} className="space-y-4">
        {" "}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Title *
            </label>{" "}
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Organization *
            </label>{" "}
            <input
              type="text"
              value={formData.organization}
              onChange={(e) =>
                setFormData({ ...formData, organization: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />{" "}
          </div>{" "}
        </div>{" "}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Year *
            </label>{" "}
            <input
              type="text"
              value={formData.year}
              onChange={(e) =>
                setFormData({ ...formData, year: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="2026"
              required
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Certificate Link
            </label>{" "}
            <input
              type="url"
              value={formData.driveLink}
              onChange={(e) =>
                setFormData({ ...formData, driveLink: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://drive.google.com/file/d/..."
            />{" "}
          </div>{" "}
        </div>{" "}
        <div>
          {" "}
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Description *
          </label>{" "}
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            rows="4"
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />{" "}
        </div>{" "}
        <div>
          {" "}
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Card Gradient Class
          </label>{" "}
          <input
            type="text"
            value={formData.color}
            onChange={(e) =>
              setFormData({ ...formData, color: e.target.value })
            }
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="from-blue-500 to-cyan-500"
          />{" "}
        </div>{" "}
        <div className="flex gap-3 justify-end">
          {" "}
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            {" "}
            Cancel{" "}
          </button>{" "}
          <button
            type="submit"
            className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            {" "}
            {achievement ? "Update" : "Create"} Achievement{" "}
          </button>{" "}
        </div>{" "}
      </form>{" "}
    </div>
  );
};
export default AchievementForm;
