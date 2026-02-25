import React from "react";
import { Briefcase, Calendar, MapPin, Award, Edit, Trash2 } from "lucide-react";
const ExperienceCard = ({ experience, onEdit, onDelete }) => {
  return (
    <div className="bg-gray-700/20 rounded-2xl border border-gray-700/50 p-6">
      {" "}
      <div className="flex items-start justify-between mb-4">
        {" "}
        <div className="flex items-center gap-4">
          {" "}
          <div className="p-3 bg-blue-500/20 rounded-lg">
            {" "}
            <Briefcase className="text-blue-400" size={20} />{" "}
          </div>{" "}
          <div>
            {" "}
            <h4 className="font-semibold text-white text-lg">
              {experience.title}
            </h4>{" "}
            <p className="text-cyan-400">{experience.company}</p>{" "}
          </div>{" "}
        </div>{" "}
        <div className="flex gap-2">
          {" "}
          <button
            onClick={() => onEdit(experience)}
            className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-colors"
          >
            {" "}
            <Edit className="text-blue-400" size={16} />{" "}
          </button>{" "}
          <button
            onClick={() => onDelete(experience._id)}
            className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
          >
            {" "}
            <Trash2 className="text-red-400" size={16} />{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {" "}
        <div className="flex items-center gap-2 text-gray-300">
          {" "}
          <Calendar className="text-blue-400" size={16} />{" "}
          <span>{experience.period}</span>{" "}
        </div>{" "}
        <div className="flex items-center gap-2 text-gray-300">
          {" "}
          <MapPin className="text-cyan-400" size={16} />{" "}
          <span>{experience.location}</span>{" "}
        </div>{" "}
      </div>{" "}
      <p className="text-gray-300 mb-4">{experience.description}</p>{" "}
      <div className="flex flex-wrap gap-2 mb-3">
        {" "}
        {Array.isArray(experience.technologies) &&
          experience.technologies.map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-500/10 text-blue-300 rounded text-xs border border-blue-500/20"
            >
              {" "}
              {tech}{" "}
            </span>
          ))}{" "}
      </div>{" "}
      <div className="space-y-2">
        {" "}
        {Array.isArray(experience.achievements) &&
          experience.achievements.map((achievement, index) => (
            <div key={index} className="flex items-center gap-2">
              {" "}
              <Award className="text-green-400" size={14} />{" "}
              <span className="text-green-300 text-sm">{achievement}</span>{" "}
            </div>
          ))}{" "}
      </div>{" "}
    </div>
  );
};
export default ExperienceCard;
