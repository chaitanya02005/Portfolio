import React, { useEffect } from "react";
import { FaGithub, FaLinkedin, FaReact, FaPython, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiLeetcode, SiX, SiFirebase, SiMongodb } from "react-icons/si";
import { cn } from "../lib/utils";
import { DrawLineText } from "./ui/draw_line_text";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const xTransform = useTransform(smoothMouseX, [-0.5, 0.5], [-35, 35]);
  const yTransform = useTransform(smoothMouseY, [-0.5, 0.5], [-35, 35]);
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX / innerWidth - 0.5);
      mouseY.set(clientY / innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative flex min-h-[50rem] md:min-h-screen w-full items-center justify-center overflow-hidden bg-slate-50">
      
      {/* 1. Fluid Aurora / Gradient Orbs Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: [0, 100, 0, -100, 0],
            y: [0, -50, 100, -50, 0],
            scale: [1, 1.2, 1, 0.8, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-indigo-200/40 rounded-full mix-blend-multiply filter blur-[100px] opacity-70"
        />
        <motion.div
          animate={{
            x: [0, -100, 50, 100, 0],
            y: [0, 100, -50, 100, 0],
            scale: [1, 0.9, 1.2, 0.9, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-1/4 w-[35rem] h-[35rem] bg-emerald-200/40 rounded-full mix-blend-multiply filter blur-[100px] opacity-70"
        />
        <motion.div
          animate={{
            x: [0, 50, -100, 50, 0],
            y: [0, -100, 50, -100, 0],
            scale: [1, 1.3, 0.9, 1.3, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[45rem] h-[45rem] bg-slate-300/50 rounded-full mix-blend-multiply filter blur-[120px] opacity-60"
        />
      </div>

      {/* 2. Floating Tech Nodes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }} 
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[15%] text-slate-300/80 text-6xl blur-[1px]"
        >
          <FaReact />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 30, 0], rotate: [0, -15, 15, 0] }} 
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[25%] right-[15%] text-slate-300/80 text-6xl blur-[1px]"
        >
          <FaPython />
        </motion.div>
        <motion.div 
          animate={{ y: [0, -25, 0], rotate: [0, 5, -5, 0] }} 
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] right-[20%] text-slate-300/80 text-5xl blur-[2px]"
        >
          <SiFirebase />
        </motion.div>
        <motion.div 
          animate={{ x: [0, 20, 0], rotate: [0, -10, 10, 0] }} 
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] left-[25%] text-slate-300/60 text-7xl blur-[3px]"
        >
          <FaNodeJs />
        </motion.div>
        <motion.div 
          animate={{ y: [0, -35, 0], rotate: [0, 15, -15, 0] }} 
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[50%] left-[8%] text-slate-300/70 text-5xl blur-[2px]"
        >
          <SiMongodb />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 25, 0], x: [0, 15, 0], rotate: [0, 20, -10, 0] }} 
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] right-[40%] text-slate-300/60 text-6xl blur-[2px]"
        >
          <FaGitAlt />
        </motion.div>
      </div>

      {/* 3. Main Content (Parallax tracking mouse) */}
      <motion.div 
        style={{ x: xTransform, y: yTransform }}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 }
          }
        }}
        className="relative z-20 text-center flex flex-col items-center max-w-4xl px-4"
      >
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-3 mb-4 w-full px-2">
          <span
            className="font-bold tracking-tight bg-gradient-to-b from-slate-700 to-slate-900 bg-clip-text text-transparent
                       text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center"
            style={{ lineHeight: 1 }}
          >
            Hi, I'm
          </span>
          <div className="w-full sm:w-auto flex justify-center overflow-visible max-w-[90vw]">
            <DrawLineText
              fontSize={{
                base: 32,
                sm: 50,
                md: 60,
                lg: 70,
              }}
              strokeWidth={1.5}
              text="Chaitanya Reddy"
              color="url(#gradient)"
              style={{ maxWidth: '100%' }}
            />
          </div>
        </motion.div>

        <svg width="0" height="0">
          <defs>
            <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#334155" offset="0%" />
              <stop stopColor="#0f172a" offset="100%" />
            </linearGradient>
          </defs>
        </svg>

        {/* Simple & Unique Subtitle */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="mt-4 text-center">
          <h2 className="text-xl md:text-2xl font-medium tracking-wide text-slate-600">
            From Vision to Reality Through Code.
          </h2>
        </motion.div>

        {/* Social Icons */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="flex justify-center gap-6 mt-10 text-3xl">
          <motion.a whileHover={{ scale: 1.2, rotate: 5, color: '#181717' }} whileTap={{ scale: 0.9 }} href="https://github.com/chaitanya02005" target="_blank" rel="noopener noreferrer" className="icon-circle transition-colors text-slate-500 drop-shadow-sm"><FaGithub /></motion.a>
          <motion.a whileHover={{ scale: 1.2, rotate: -5, color: '#0a66c2' }} whileTap={{ scale: 0.9 }} href="https://www.linkedin.com/in/chaitanya02005/" target="_blank" rel="noopener noreferrer" className="icon-circle transition-colors text-slate-500 drop-shadow-sm"><FaLinkedin /></motion.a>
          <motion.a whileHover={{ scale: 1.2, rotate: 5, color: '#000000' }} whileTap={{ scale: 0.9 }} href="https://x.com/" target="_blank" rel="noopener noreferrer" className="icon-circle transition-colors text-slate-500 drop-shadow-sm"><SiX /></motion.a>
          <motion.a whileHover={{ scale: 1.2, rotate: -5, color: '#ffa116' }} whileTap={{ scale: 0.9 }} href="https://leetcode.com/u//" target="_blank" rel="noopener noreferrer" className="icon-circle transition-colors text-slate-500 drop-shadow-sm"><SiLeetcode /></motion.a>
        </motion.div>
        
        {/* Polished Button */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          className="mt-14 flex justify-center"
        >
          <a href="/resume.pdf" download="Chaitanya_Reddy_Resume.pdf">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden rounded-full bg-slate-900 text-white px-10 py-4 font-bold uppercase tracking-widest text-sm shadow-2xl transition-all group"
            >
              <span className="relative z-10">Download Resume</span>
              {/* Subtle hover gradient reveal */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </a>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Hero;
