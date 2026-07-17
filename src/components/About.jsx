import React from 'react';
import { cn } from "../lib/utils";
import BlurImage from './utils/BlurImage';
import { Helmet } from 'react-helmet-async';
import profilePic from '../assets/profile_pic.jpg';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="about-container relative flex min-h-screen w-full items-center justify-center py-24 px-4 overflow-hidden">
      <Helmet>
        <title>Chaitanya Reddy - About</title>
        <meta name="description" content="Learn more about Chaitanya Reddy, a passionate full-stack developer with expertise in React, Node.js, AI/ML, UI/UX design, and entrepreneurial ventures. Discover my journey and goals." />
      </Helmet>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative z-20"
      >
        
        {/* Left Side: Clean Profile Image */}
        <div className="w-full lg:w-5/12 flex justify-center lg:justify-end">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden shadow-2xl"
          >
            <BlurImage
              src={profilePic}
              blurhash="LAB._mEN5SkC-TNdofWX0hay}=WC"
              alt="Profile"
              className="w-full h-full object-cover"
              imageClassName="object-[center_35%]"
            />
          </motion.div>
        </div>

        {/* Right Side: Simple Text Content */}
        <div className="w-full lg:w-7/12 flex flex-col text-center lg:text-left text-slate-700">
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight bg-gradient-to-b from-slate-600 to-slate-900 bg-clip-text text-transparent mb-8">
            About Me.
          </h1>
          <div className="space-y-6 max-w-2xl mx-auto lg:mx-0">
            <p className="text-lg leading-relaxed text-slate-600 font-medium">
              I am a Software Engineer passionate about designing and building scalable, secure, and intelligent software solutions that solve real-world problems. My interests span full-stack development and artificial intelligence, where I enjoy transforming complex ideas into reliable, high-quality applications.
            </p>
            <p className="text-lg leading-relaxed text-slate-600 font-medium">
              I believe that great software is built on strong engineering principles, clean architecture, and continuous improvement. I approach every challenge with curiosity, analytical thinking, and a commitment to writing maintainable, efficient, and user-focused solutions. Staying current with emerging technologies and industry best practices is an essential part of my growth as an engineer.
            </p>
            <p className="text-lg leading-relaxed text-slate-600 font-medium">
              Beyond writing code, I value collaboration, adaptability, and lifelong learning. I enjoy working in environments that encourage innovation, knowledge sharing, and technical excellence. My goal is to contribute to impactful products, solve meaningful engineering challenges, and continuously evolve as a software engineer while creating technology that delivers lasting value.
            </p>
          </div>
        </div>

      </motion.div>
    </section>
  );
};

export default About;