import React from "react";
import { Edit, Trash2, Award, Calendar } from "lucide-react";
const AchievementCard = ({ achievement, onEdit, onDelete }) => {
  return (
    <div className="bg-gray-700/20 rounded-xl border border-gray-700/50 p-5">
      {" "}
      <div className="flex items-start justify-between gap-3">
        {" "}
        <div>
          {" "}
          <h4 className="text-lg font-semibold text-white">
            {achievement.title}
          </h4>{" "}
          <p className="text-cyan-400">{achievement.organization}</p>{" "}
        </div>{" "}
        <div className="flex items-center gap-2">
          {" "}
          <button
            onClick={() => onEdit(achievement)}
            className="p-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors"
          >
            {" "}
            <Edit size={16} />{" "}
          </button>{" "}
          <button
            onClick={() => onDelete(achievement._id)}
            className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
          >
            {" "}
            <Trash2 size={16} />{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      <div className="mt-3 flex items-center gap-4 text-sm text-gray-300">
        {" "}
        <span className="inline-flex items-center gap-1">
          {" "}
          <Calendar size={14} /> {achievement.year || "N/A"}{" "}
        </span>{" "}
        <span className="inline-flex items-center gap-1">
          {" "}
          <Award size={14} /> Achievement{" "}
        </span>{" "}
      </div>{" "}
      {achievement.description && (
        <p className="text-gray-300 text-sm mt-3">{achievement.description}</p>
      )}{" "}
      {achievement.driveLink && (
        <a
          href={achievement.driveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 text-sm text-blue-400 hover:text-blue-300"
        >
          {" "}
          View Certificate Link{" "}
        </a>
      )}{" "}
    </div>
  );
};
export default AchievementCard;
