import React from "react";
import { Edit, Trash2, Github, ExternalLink } from "lucide-react";
const ProjectCard = ({ project, onEdit, onDelete }) => {
  return (
    <div className="bg-gray-700/20 rounded-2xl border border-gray-700/50 p-6">
      {" "}
      <div className="flex items-start justify-between mb-4">
        {" "}
        <div>
          {" "}
          <h4 className="font-semibold text-white text-lg mb-1">
            {project.title}
          </h4>{" "}
          <div className="flex items-center gap-2">
            {" "}
            <span
              className={`px-2 py-1 text-xs rounded-full ${project.category === "Full Stack" ? "bg-blue-500/20 text-blue-400" : project.category === "Frontend" ? "bg-purple-500/20 text-purple-400" : project.category === "Backend" ? "bg-green-500/20 text-green-400" : "bg-orange-500/20 text-orange-400"}`}
            >
              {" "}
              {project.category}{" "}
            </span>{" "}
            <span
              className={`px-2 py-1 text-xs rounded-full ${project.status === "Completed" ? "bg-green-500/20 text-green-400" : project.status === "In Progress" ? "bg-yellow-500/20 text-yellow-400" : "bg-blue-500/20 text-blue-400"}`}
            >
              {" "}
              {project.status}{" "}
            </span>{" "}
          </div>{" "}
        </div>{" "}
        <div className="flex gap-2">
          {" "}
          <button
            onClick={() => onEdit(project)}
            className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-colors"
          >
            {" "}
            <Edit className="text-blue-400" size={16} />{" "}
          </button>{" "}
          <button
            onClick={() => onDelete(project._id)}
            className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
          >
            {" "}
            <Trash2 className="text-red-400" size={16} />{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      <p className="text-gray-400 text-sm mb-3 line-clamp-2">
        {project.description}
      </p>{" "}
      <div className="flex flex-wrap gap-2 mb-3">
        {" "}
        {Array.isArray(project.technologies) &&
          project.technologies.slice(0, 4).map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-600/50 text-gray-300 rounded text-xs"
            >
              {" "}
              {tech}{" "}
            </span>
          ))}{" "}
        {Array.isArray(project.technologies) &&
          project.technologies.length > 4 && (
            <span className="px-2 py-1 bg-gray-600/50 text-gray-300 rounded text-xs">
              {" "}
              +{project.technologies.length - 4} more{" "}
            </span>
          )}{" "}
      </div>{" "}
      <div className="flex items-center justify-between text-sm text-gray-400">
        {" "}
        <span>{project.date}</span>{" "}
        <div className="flex gap-2">
          {" "}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              {" "}
              <Github size={16} />{" "}
            </a>
          )}{" "}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white"
            >
              {" "}
              <ExternalLink size={16} />{" "}
            </a>
          )}{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
export default ProjectCard;
