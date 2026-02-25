import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award } from "lucide-react";
import { API_BASE } from "../utils/api";
const Achievements = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [achievementsData, setAchievementsData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/achievements`);
        const data = await response.json();
        const achievements = Array.isArray(data?.result) ? data.result : [];
        setAchievementsData(achievements);
      } catch (error) {
        console.error("Error fetching achievements:", error);
        setAchievementsData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAchievements();
  }, []);
  const getDrivePreviewLink = (driveLink) => {
    const fileId = driveLink?.match(/\/d\/([^\/]+)/)?.[1];
    if (fileId) {
      return `https://drive.google.com/file/d/${fileId}/preview`;
    }
    return driveLink;
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    hover: {
      scale: 1.03,
      y: -8,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };
  return (
    <motion.section
      id="achievement"
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
      className="min-h-screen py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900"
    >
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <motion.div variants={itemVariants} className="text-center mb-16">
          {" "}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            {" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              Achievements{" "}
            </span>{" "}
          </motion.h2>{" "}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={inView ? { opacity: 1, width: 100 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full w-24"
          />{" "}
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-300 mt-6 max-w-2xl mx-auto"
          >
            {" "}
            Achievement data is loaded from your dashboard posts.{" "}
          </motion.p>{" "}
        </motion.div>{" "}
        {loading ? (
          <div className="text-center text-gray-400 py-16">
            Loading achievements...
          </div>
        ) : achievementsData.length === 0 ? (
          <div className="text-center text-gray-400 py-16">
            No achievements found. Add from dashboard.
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {" "}
            {achievementsData.map((achievement, index) => (
              <motion.div
                key={achievement._id || index}
                variants={cardVariants}
                whileHover="hover"
                className="group"
              >
                {" "}
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-yellow-500/30 transition-all duration-300 h-full relative overflow-hidden">
                  {" "}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${achievement.color || "from-blue-500 to-cyan-500"} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
                  />{" "}
                  <div className="absolute top-4 right-4">
                    {" "}
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${achievement.color || "from-blue-500 to-cyan-500"} text-white`}
                    >
                      {" "}
                      {achievement.year || "N/A"}{" "}
                    </span>{" "}
                  </div>{" "}
                  <h3 className="text-xl font-bold text-white mb-2 pr-16">
                    {achievement.title}
                  </h3>{" "}
                  <p className="text-yellow-400 font-semibold mb-4">
                    {achievement.organization}
                  </p>{" "}
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {achievement.description}
                  </p>{" "}
                  {achievement.driveLink ? (
                    <div className="relative rounded-lg overflow-hidden border border-gray-600 bg-gray-900">
                      {" "}
                      <div className="aspect-video">
                        {" "}
                        <iframe
                          src={getDrivePreviewLink(achievement.driveLink)}
                          className="w-full h-full"
                          title={`Preview of ${achievement.title}`}
                          loading="lazy"
                        />{" "}
                      </div>{" "}
                    </div>
                  ) : (
                    <div className="h-40 rounded-lg bg-gray-900 border border-gray-700 flex items-center justify-center text-gray-500">
                      {" "}
                      <Award size={22} />{" "}
                    </div>
                  )}{" "}
                </div>{" "}
              </motion.div>
            ))}{" "}
          </motion.div>
        )}{" "}
      </div>{" "}
    </motion.section>
  );
};
export default Achievements;
