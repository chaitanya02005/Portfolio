import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode, SiX } from "react-icons/si";

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="w-full relative z-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Subtle Gradient Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-12">
          
          {/* Copyright & Branding */}
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xl font-bold tracking-tight bg-gradient-to-b from-slate-600 to-slate-900 bg-clip-text text-transparent">
              Chaitanya Reddy.
            </span>
            <p className="text-sm text-slate-500 mt-2">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-5 text-slate-400">
            <motion.a whileHover={{ scale: 1.2, color: '#181717' }} whileTap={{ scale: 0.9 }} href="https://github.com/chaitanya02005" target="_blank" rel="noopener noreferrer" className="transition-colors">
              <FaGithub size={20} />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2, color: '#0a66c2' }} whileTap={{ scale: 0.9 }} href="https://www.linkedin.com/in/chaitanya02005/" target="_blank" rel="noopener noreferrer" className="transition-colors">
              <FaLinkedin size={20} />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2, color: '#000000' }} whileTap={{ scale: 0.9 }} href="https://x.com/" target="_blank" rel="noopener noreferrer" className="transition-colors">
              <SiX size={18} />
            </motion.a>
            <motion.a whileHover={{ scale: 1.2, color: '#ffa116' }} whileTap={{ scale: 0.9 }} href="https://leetcode.com/u//" target="_blank" rel="noopener noreferrer" className="transition-colors">
              <SiLeetcode size={20} />
            </motion.a>
          </div>

          {/* Footer Navigation */}
          <div className="flex flex-col items-center md:items-end gap-2 text-sm font-semibold text-slate-500">
            {['about', 'skills', 'projects', 'contact'].map((section) => (
              <a 
                key={section} 
                href={`#${section}`} 
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(section);
                  if (el) {
                    if (window.lenis) {
                      window.lenis.scrollTo(el);
                    } else {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
                className="hover:text-slate-900 transition-colors capitalize"
              >
                {section}
              </a>
            ))}
          </div>

        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;