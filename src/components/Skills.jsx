import React from "react";
import { motion } from "framer-motion";
import {
  FaReact, FaHtml5, FaCss3Alt, FaJs, FaPython, FaBrain, FaRobot,
  FaGlobe, FaGitAlt, FaGithub, FaNodeJs,
} from "react-icons/fa";
import { SiC, SiMongodb, SiFastapi } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const Skills = () => {
  const allSkills = [
    { name: "C", icon: <SiC color="#00599C" />, color: "#00599C" },
    { name: "Python", icon: <FaPython color="#3776AB" />, color: "#3776AB" },
    { name: "Java", icon: <img src="/Java_Logo.png" alt="Java" className="w-5 h-5 object-contain" />, color: "#F26522" },
    { name: "MySQL", icon: <img src="/mysql_logo.png" alt="Mysql" className="w-5 h-5 object-contain" />, color: "#006994" },
    { name: "MongoDB", icon: <SiMongodb color="#47A248" />, color: "#47A248" },
    { name: "Firebase", icon: <img src="/firebase_logo.png" alt="Firebase" className="w-5 h-5 object-contain" />, color: "#FFA611" },
    { name: "HTML5", icon: <FaHtml5 color="#E34F26" />, color: "#E34F26" },
    { name: "CSS3", icon: <FaCss3Alt color="#1572B6" />, color: "#1572B6" },
    { name: "JavaScript", icon: <FaJs color="#F7DF1E" />, color: "#F7DF1E" },
    { name: "React", icon: <FaReact color="#61DAFB" />, color: "#61DAFB" },
    { name: "Machine Learning", icon: <FaBrain color="#8A2BE2" />, color: "#8A2BE2" },
    { name: "Generative AI", icon: <FaRobot color="#00C7A7" />, color: "#00C7A7" },
    { name: "Web Development", icon: <FaGlobe color="#E91E63" />, color: "#E91E63" },
    { name: "Git", icon: <FaGitAlt color="#F05032" />, color: "#F05032" },
    { name: "GitHub", icon: <FaGithub color="#0f172a" />, color: "#0f172a" },
    { name: "Node.js", icon: <FaNodeJs color="#68A063" />, color: "#68A063" },
    { name: "VS Code", icon: <VscVscode color="#007ACC" />, color: "#007ACC" },
    { name: "Cursor", icon: <img src="/cursor_logo.svg" alt="Cursor" className="w-5 h-5 object-contain" />, color: "#0F172A" },
    { name: "FastAPI", icon: <SiFastapi color="#009688" />, color: "#009688" },
  ];

  // Split into two rows
  const half = Math.ceil(allSkills.length / 2);
  const row1 = allSkills.slice(0, half);
  const row2 = allSkills.slice(half);

  const MarqueeRow = ({ items, direction }) => (
    <div className={`flex w-max gap-4 md:gap-8 ${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"}`}>
      {/* Duplicate items for seamless infinite looping */}
      {[...items, ...items, ...items, ...items].map((skill, index) => (
        <div
          key={index}
          className="flex items-center gap-3 bg-white/40 backdrop-blur-xl border border-white/60 shadow-sm rounded-full px-6 py-3 hover:shadow-lg hover:bg-white/60 transition-all duration-300 cursor-pointer group"
        >
          <div className="text-2xl group-hover:scale-110 transition-transform duration-300">
            {skill.icon}
          </div>
          <span className="text-slate-700 font-semibold text-sm md:text-base whitespace-nowrap">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative min-h-[40rem] md:min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-4 py-20">
      
      <style>
        {`
          @keyframes marquee-left {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          @keyframes marquee-right {
            from { transform: translateX(-50%); }
            to { transform: translateX(0); }
          }
          .animate-marquee-left {
            animation: marquee-left 40s linear infinite;
          }
          .animate-marquee-right {
            animation: marquee-right 40s linear infinite;
          }
          .marquee-container:hover .animate-marquee-left,
          .marquee-container:hover .animate-marquee-right {
            animation-play-state: paused;
          }
        `}
      </style>

      {/* Heading */}
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        className="text-5xl sm:text-7xl font-bold tracking-tight text-center bg-gradient-to-b from-slate-600 to-slate-900 bg-clip-text text-transparent z-20 mb-4"
      >
        What I Build With.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        className="text-slate-500 text-lg md:text-xl font-medium mb-16 text-center max-w-2xl"
      >
        A look at the programming languages, frameworks, and tools I use every day.
      </motion.p>

      {/* Marquees */}
      <div 
        className="relative w-full max-w-7xl mx-auto overflow-hidden marquee-container py-4"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
        }}
      >
        <div className="flex flex-col gap-6 md:gap-8">
          <MarqueeRow items={row1} direction="left" />
          <MarqueeRow items={row2} direction="right" />
        </div>
      </div>
    </div>
  );
};

export default Skills;
