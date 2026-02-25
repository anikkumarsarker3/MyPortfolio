import React, { useState } from "react";
import { X } from "lucide-react";
const TechnologyInput = ({ technologies, setTechnologies }) => {
  const [inputValue, setInputValue] = useState("");
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      if (!technologies.includes(inputValue.trim())) {
        setTechnologies([...technologies, inputValue.trim()]);
      }
      setInputValue("");
    }
  };
  const removeTechnology = (techToRemove) => {
    setTechnologies(technologies.filter((tech) => tech !== techToRemove));
  };
  return (
    <div>
      {" "}
      <label className="block text-sm font-medium text-gray-300 mb-2">
        {" "}
        Technologies *{" "}
      </label>{" "}
      <div className="flex flex-wrap gap-2 mb-2 p-2 bg-gray-800/50 border border-gray-700 rounded-lg min-h-12">
        {" "}
        {technologies.map((tech, index) => (
          <span
            key={index}
            className="flex items-center gap-1 px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-sm border border-blue-500/30"
          >
            {" "}
            {tech}{" "}
            <button
              type="button"
              onClick={() => removeTechnology(tech)}
              className="text-blue-400 hover:text-blue-300"
            >
              {" "}
              <X size={14} />{" "}
            </button>{" "}
          </span>
        ))}{" "}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-400 min-w-32"
          placeholder="Type technology and press Enter..."
        />{" "}
      </div>{" "}
      <p className="text-xs text-gray-400">
        Type technology names and press Enter to add them
      </p>{" "}
    </div>
  );
};
export default TechnologyInput;
