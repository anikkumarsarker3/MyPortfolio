import React from "react";
import { Home, LogOut } from "lucide-react";
const DashboardHeader = ({ onBackToHome, onLogout }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700/50">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {" "}
        <div className="flex items-center justify-between">
          {" "}
          <div>
            {" "}
            <h1 className="text-2xl font-bold text-white">
              Admin Dashboard
            </h1>{" "}
            <p className="text-gray-400">Manage your portfolio website</p>{" "}
          </div>{" "}
          <div className="flex items-center gap-4">
            {" "}
            <button
              onClick={onBackToHome}
              className="flex items-center gap-2 px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
            >
              {" "}
              <Home size={16} />{" "}
            </button>{" "}
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
            >
              {" "}
              <LogOut size={18} />{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </header>
  );
};
export default DashboardHeader;
