import React, { useState, useEffect } from "react";
import { Plus, RefreshCw, FolderOpen } from "lucide-react";
import ProjectCard from "./ProjectCard";
import ProjectForm from "./ProjectForm";
import { adminApi } from "../../utils/api";
const ProjectsTab = ({ getAdminToken }) => {
  const [projects, setProjects] = useState([]);
  const [editingProject, setEditingProject] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchProjects();
  }, []);
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await adminApi.fetchProjects(getAdminToken());
      setProjects(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (projectId) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await adminApi.deleteProject(getAdminToken(), projectId);
        fetchProjects();
      } catch (error) {
        console.error("Error deleting project:", error);
      }
    }
  };
  const handleEdit = (project) => {
    setEditingProject(project);
    setShowForm(true);
  };
  const handleFormSave = () => {
    setShowForm(false);
    setEditingProject(null);
    fetchProjects();
  };
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingProject(null);
  };
  return (
    <div>
      {" "}
      <div className="flex items-center justify-between mb-6">
        {" "}
        <h3 className="text-xl font-bold text-white">Manage Projects</h3>{" "}
        <button
          onClick={() => {
            setEditingProject(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
        >
          {" "}
          <Plus size={18} /> Add Project{" "}
        </button>{" "}
      </div>{" "}
      {showForm && (
        <ProjectForm
          project={editingProject}
          onSave={handleFormSave}
          onCancel={handleFormCancel}
          getAdminToken={getAdminToken}
        />
      )}{" "}
      {loading ? (
        <div className="flex justify-center items-center py-12">
          {" "}
          <RefreshCw size={24} className="text-blue-400 animate-spin" />{" "}
          <span className="ml-2 text-gray-400">Loading projects...</span>{" "}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {" "}
          {projects.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-400">
              {" "}
              <FolderOpen size={48} className="mx-auto mb-4 opacity-50" />{" "}
              <p className="text-lg">No projects found</p>{" "}
              <p className="text-sm">
                Create your first project to get started
              </p>{" "}
            </div>
          ) : (
            projects.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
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
export default ProjectsTab;
