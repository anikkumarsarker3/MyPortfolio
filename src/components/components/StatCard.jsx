import React from "react";
import { motion } from "framer-motion";
const StatCard = ({ title, value, icon: Icon, color }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className={`bg-gradient-to-br from-${color}-500/10 to-${color}-600/10 border border-${color}-500/20 rounded-2xl p-6 backdrop-blur-sm`}
  >
    {" "}
    <div className="flex items-center justify-between">
      {" "}
      <div>
        {" "}
        <p className="text-gray-400 text-sm font-medium">{title}</p>{" "}
        <p className="text-2xl font-bold text-white mt-2">{value}</p>{" "}
      </div>{" "}
      <div className={`p-3 bg-${color}-500/20 rounded-lg`}>
        {" "}
        <Icon className={`text-${color}-400`} size={24} />{" "}
      </div>{" "}
    </div>{" "}
  </motion.div>
);
export default StatCard;
