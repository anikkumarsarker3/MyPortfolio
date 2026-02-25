import React, { useState, useEffect } from "react";
import { Plus, Trash2, RefreshCw } from "lucide-react";
import TechnologyInput from "../shared/TechnologyInput";
import { adminApi, uploadToCloudinary } from "../../utils/api";
const ProjectForm = ({ project, onSave, onCancel, getAdminToken }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    detailedDescription: "",
    technologies: [],
    category: "Frontend",
    date: new Date().getFullYear().toString(),
    githubUrl: "",
    liveUrl: "",
    status: "Completed",
    features: [],
    challenges: "",
    lessons: "",
    screenshots: [],
  });
  const [uploading, setUploading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || "",
        description: project.description || "",
        detailedDescription: project.detailedDescription || "",
        technologies: Array.isArray(project.technologies)
          ? project.technologies
          : [],
        category: project.category || "Frontend",
        date: project.date || new Date().getFullYear().toString(),
        githubUrl: project.githubUrl || "",
        liveUrl: project.liveUrl || "",
        status: project.status || "Completed",
        features: Array.isArray(project.features) ? project.features : [],
        challenges: project.challenges || "",
        lessons: project.lessons || "",
        screenshots: Array.isArray(project.screenshots)
          ? project.screenshots
          : [],
      });
    }
  }, [project]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    try {
      if (project?._id) {
        await adminApi.updateProject(getAdminToken(), project._id, formData);
      } else {
        await adminApi.createProject(getAdminToken(), formData);
      }
      onSave();
    } catch (error) {
      console.error("Error saving project:", error);
      setSubmitError(error?.message || "Network error while saving project");
    }
  };
  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ""] });
  };
  const updateFeature = (index, value) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };
  const removeFeature = (index) => {
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData({ ...formData, features: newFeatures });
  };
  const addScreenshot = async (file) => {
    try {
      setUploading(true);
      const imageUrl = await uploadToCloudinary(file);
      setFormData({
        ...formData,
        screenshots: [...formData.screenshots, imageUrl],
      });
    } catch (error) {
      console.error("Failed to upload screenshot:", error);
      alert("Failed to upload screenshot. Please try again.");
    } finally {
      setUploading(false);
    }
  };
  const removeScreenshot = (index) => {
    const newScreenshots = formData.screenshots.filter((_, i) => i !== index);
    setFormData({ ...formData, screenshots: newScreenshots });
  };
  return (
    <div className="bg-gray-700/20 rounded-2xl border border-gray-700/50 p-6 mb-6">
      {" "}
      <h3 className="text-xl font-bold text-white mb-4">
        {" "}
        {project ? "Edit Project" : "Add New Project"}{" "}
      </h3>{" "}
      {submitError && (
        <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/15 p-3 text-sm text-red-300">
          {" "}
          {submitError}{" "}
        </div>
      )}{" "}
      <form onSubmit={handleSubmit} className="space-y-6">
        {" "}
        {/* Basic Information */}{" "}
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
              Category *
            </label>{" "}
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {" "}
              <option value="Frontend">Frontend</option>{" "}
              <option value="Backend">Backend</option>{" "}
              <option value="Full Stack">Full Stack</option>{" "}
              <option value="Mobile">Mobile</option>{" "}
            </select>{" "}
          </div>{" "}
        </div>{" "}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Date *
            </label>{" "}
            <input
              type="text"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="2024"
              required
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Status *
            </label>{" "}
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {" "}
              <option value="Completed">Completed</option>{" "}
              <option value="In Progress">In Progress</option>{" "}
              <option value="Planning">Planning</option>{" "}
            </select>{" "}
          </div>{" "}
        </div>{" "}
        {/* URLs */}{" "}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              GitHub URL
            </label>{" "}
            <input
              type="url"
              value={formData.githubUrl}
              onChange={(e) =>
                setFormData({ ...formData, githubUrl: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://github.com/username/project"
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Live Demo URL
            </label>{" "}
            <input
              type="url"
              value={formData.liveUrl}
              onChange={(e) =>
                setFormData({ ...formData, liveUrl: e.target.value })
              }
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://project-demo.vercel.app"
            />{" "}
          </div>{" "}
        </div>{" "}
        {/* Descriptions */}{" "}
        <div>
          {" "}
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Short Description *
          </label>{" "}
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            rows="3"
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Brief description that appears in project cards..."
            required
          />{" "}
        </div>{" "}
        <div>
          {" "}
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Detailed Description
          </label>{" "}
          <textarea
            value={formData.detailedDescription}
            onChange={(e) =>
              setFormData({ ...formData, detailedDescription: e.target.value })
            }
            rows="4"
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Comprehensive description for project details page..."
          />{" "}
        </div>{" "}
        {/* Technologies */}{" "}
        <TechnologyInput
          technologies={formData.technologies}
          setTechnologies={(techs) =>
            setFormData({ ...formData, technologies: techs })
          }
        />{" "}
        {/* Features */}{" "}
        <div>
          {" "}
          <div className="flex items-center justify-between mb-2">
            {" "}
            <label className="block text-sm font-medium text-gray-300">
              Features
            </label>{" "}
            <button
              type="button"
              onClick={addFeature}
              className="flex items-center gap-1 px-3 py-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded text-sm transition-colors"
            >
              {" "}
              <Plus size={14} /> Add Feature{" "}
            </button>{" "}
          </div>{" "}
          <div className="space-y-2">
            {" "}
            {formData.features.map((feature, index) => (
              <div key={index} className="flex gap-2">
                {" "}
                <input
                  type="text"
                  value={feature}
                  onChange={(e) => updateFeature(index, e.target.value)}
                  className="flex-1 px-3 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  placeholder={`Feature ${index + 1}`}
                />{" "}
                <button
                  type="button"
                  onClick={() => removeFeature(index)}
                  className="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                >
                  {" "}
                  <Trash2 size={14} />{" "}
                </button>{" "}
              </div>
            ))}{" "}
            {formData.features.length === 0 && (
              <p className="text-gray-400 text-sm italic">
                No features added yet
              </p>
            )}{" "}
          </div>{" "}
        </div>{" "}
        {/* Challenges & Lessons */}{" "}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Challenges
            </label>{" "}
            <textarea
              value={formData.challenges}
              onChange={(e) =>
                setFormData({ ...formData, challenges: e.target.value })
              }
              rows="3"
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Describe the challenges faced during development..."
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Lessons Learned
            </label>{" "}
            <textarea
              value={formData.lessons}
              onChange={(e) =>
                setFormData({ ...formData, lessons: e.target.value })
              }
              rows="3"
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="What you learned from this project..."
            />{" "}
          </div>{" "}
        </div>{" "}
        {/* Screenshots */}{" "}
        <div>
          {" "}
          <div className="flex items-center justify-between mb-2">
            {" "}
            <label className="block text-sm font-medium text-gray-300">
              Screenshots
            </label>{" "}
            <div className="flex items-center gap-2">
              {" "}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    addScreenshot(file);
                  }
                  e.target.value = "";
                }}
                className="hidden"
                id="screenshot-upload"
              />{" "}
              <label
                htmlFor="screenshot-upload"
                className="flex items-center gap-1 px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded text-sm transition-colors cursor-pointer"
              >
                {" "}
                {uploading ? (
                  <RefreshCw size={14} className="animate-spin" />
                ) : (
                  <Plus size={14} />
                )}{" "}
                Upload Screenshot{" "}
              </label>{" "}
            </div>{" "}
          </div>{" "}
          <div className="space-y-3">
            {" "}
            {formData.screenshots.map((screenshot, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-gray-800/30 rounded-lg border border-gray-700/50"
              >
                {" "}
                <img
                  src={screenshot}
                  alt={`Screenshot ${index + 1}`}
                  className="w-16 h-12 object-cover rounded border border-gray-600"
                />{" "}
                <div className="flex-1">
                  {" "}
                  <input
                    type="text"
                    value={screenshot}
                    readOnly
                    className="w-full px-3 py-1 bg-gray-800/50 border border-gray-700 rounded text-white text-sm"
                  />{" "}
                </div>{" "}
                <button
                  type="button"
                  onClick={() => removeScreenshot(index)}
                  className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                >
                  {" "}
                  <Trash2 size={14} />{" "}
                </button>{" "}
              </div>
            ))}{" "}
            {formData.screenshots.length === 0 && (
              <p className="text-gray-400 text-sm italic">
                No screenshots added yet
              </p>
            )}{" "}
          </div>{" "}
        </div>{" "}
        {/* Form Actions */}{" "}
        <div className="flex gap-3 justify-end pt-4 border-t border-gray-700/50">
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
            {project ? "Update" : "Create"} Project{" "}
          </button>{" "}
        </div>{" "}
      </form>{" "}
    </div>
  );
};
export default ProjectForm;
