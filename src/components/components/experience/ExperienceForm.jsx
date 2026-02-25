import React, { useState, useEffect } from "react";
import { adminApi } from "../../utils/api";
const ExperienceForm = ({ experience, onSave, onCancel, getAdminToken }) => {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    period: "",
    location: "",
    type: "Full-time",
    description: "",
    technologies: [],
    achievements: [],
  });
  const [submitError, setSubmitError] = useState("");
  useEffect(() => {
    if (experience) {
      setFormData({
        title: experience.title || "",
        company: experience.company || "",
        period: experience.period || "",
        location: experience.location || "",
        type: experience.type || "Full-time",
        description: experience.description || "",
        technologies: Array.isArray(experience.technologies)
          ? experience.technologies
          : [],
        achievements: Array.isArray(experience.achievements)
          ? experience.achievements
          : [],
      });
    }
  }, [experience]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    try {
      if (experience?._id) {
        await adminApi.updateExperience(
          getAdminToken(),
          experience._id,
          formData,
        );
      } else {
        await adminApi.createExperience(getAdminToken(), formData);
      }
      onSave();
    } catch (error) {
      console.error("Error saving experience:", error);
      setSubmitError(error?.message || "Network error while saving experience");
    }
  };
  return (
    <div className="bg-gray-700/20 rounded-2xl border border-gray-700/50 p-6 mb-6">
      {" "}
      <h3 className="text-xl font-bold text-white mb-4">
        {" "}
        {experience ? "Edit Experience" : "Add New Experience"}{" "}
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
              Job Title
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
              Company
            </label>{" "}
            <input
              type="text"
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />{" "}
          </div>{" "}
        </div>{" "}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Period
            </label>{" "}
            <input
              type="text"
              value={formData.period}
              onChange={(e) =>
                setFormData({ ...formData, period: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="2022 - 2023"
              required
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Location
            </label>{" "}
            <input
              type="text"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Type
            </label>{" "}
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {" "}
              <option value="Full-time">Full-time</option>{" "}
              <option value="Part-time">Part-time</option>{" "}
              <option value="Contract">Contract</option>{" "}
              <option value="Internship">Internship</option>{" "}
              <option value="Freelance">Freelance</option>{" "}
            </select>{" "}
          </div>{" "}
        </div>{" "}
        <div>
          {" "}
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Description
          </label>{" "}
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            rows="3"
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />{" "}
        </div>{" "}
        <div>
          {" "}
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {" "}
            Technologies (comma-separated){" "}
          </label>{" "}
          <input
            type="text"
            value={formData.technologies.join(", ")}
            onChange={(e) =>
              setFormData({
                ...formData,
                technologies: e.target.value
                  .split(",")
                  .map((tech) => tech.trim())
                  .filter((tech) => tech),
              })
            }
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="React, Node.js, MongoDB"
          />{" "}
        </div>{" "}
        <div>
          {" "}
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {" "}
            Achievements (one per line){" "}
          </label>{" "}
          <textarea
            value={formData.achievements.join("\n")}
            onChange={(e) =>
              setFormData({
                ...formData,
                achievements: e.target.value
                  .split("\n")
                  .filter((achievement) => achievement.trim()),
              })
            }
            rows="4"
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Improved performance by 40%&#10;Led 5+ successful projects"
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
            {experience ? "Update" : "Create"} Experience{" "}
          </button>{" "}
        </div>{" "}
      </form>{" "}
    </div>
  );
};
export default ExperienceForm;
