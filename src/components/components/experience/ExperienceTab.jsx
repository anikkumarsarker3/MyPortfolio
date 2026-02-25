import React, { useState, useEffect } from "react";
import { Plus, RefreshCw, Briefcase } from "lucide-react";
import ExperienceCard from "./ExperienceCard";
import ExperienceForm from "./ExperienceForm";
import { adminApi } from "../../utils/api";
const ExperienceTab = ({ getAdminToken }) => {
  const [experiences, setExperiences] = useState([]);
  const [editingExperience, setEditingExperience] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchExperiences();
  }, []);
  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const data = await adminApi.fetchExperiences(getAdminToken());
      setExperiences(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching experiences:", error);
      setExperiences([]);
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (experienceId) => {
    if (window.confirm("Are you sure you want to delete this experience?")) {
      try {
        await adminApi.deleteExperience(getAdminToken(), experienceId);
        fetchExperiences();
      } catch (error) {
        console.error("Error deleting experience:", error);
      }
    }
  };
  const handleEdit = (experience) => {
    setEditingExperience(experience);
    setShowForm(true);
  };
  const handleFormSave = () => {
    setShowForm(false);
    setEditingExperience(null);
    fetchExperiences();
  };
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingExperience(null);
  };
  return (
    <div>
      {" "}
      <div className="flex items-center justify-between mb-6">
        {" "}
        <h3 className="text-xl font-bold text-white">Manage Experience</h3>{" "}
        <button
          onClick={() => {
            setEditingExperience(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
        >
          {" "}
          <Plus size={18} /> Add Experience{" "}
        </button>{" "}
      </div>{" "}
      {showForm && (
        <ExperienceForm
          experience={editingExperience}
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
            Loading experiences...
          </span>{" "}
        </div>
      ) : (
        <div className="space-y-4">
          {" "}
          {experiences.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              {" "}
              <Briefcase size={48} className="mx-auto mb-4 opacity-50" />{" "}
              <p className="text-lg">No experience entries found</p>{" "}
              <p className="text-sm">
                Add your first experience to get started
              </p>{" "}
            </div>
          ) : (
            experiences.map((experience) => (
              <ExperienceCard
                key={experience._id}
                experience={experience}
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
export default ExperienceTab;
