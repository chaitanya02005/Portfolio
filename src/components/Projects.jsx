import React from "react";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";
import { cn } from "../lib/utils"; 
import { FaGithub } from 'react-icons/fa';
import Lenis from 'lenis';
import { useEffect,useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ProjectImage from "./utils/ProjectImage";
import sentinellVideo from "../assets/Sentinell AI.mp4";
import triptalesImg from "../assets/TripTails.png";

const projects = [
    {
    title: "Devledger",
    description:
      "Devledger is a powerful, local-first command-line interface tool designed specifically for developers to effortlessly manage and split shared infrastructure costs. It provides secure, offline-first expense tracking, group management, and automated balance settlement to streamline financial collaboration.",
    code: "https://github.com//devledger.git",
    image: "/devledger.png",
    blurhash:"L56b13~q%LWBNaNaS2bbIoWVoffk",
    tags: ["Node.js", "CLI", "Chalk"]
  },
  {
    title: "TripTales",
    description:
      "TripTales is a clean and responsive travel website created using HTML, CSS, and JavaScript. It features a modern landing page with adventure highlights, popular tour packages, and a functional contact form. Designed as a front-end mini project to demonstrate UI/UX design and web development skills.",
    code: "https://github.com/chaitanya02005/TripTails",
    image: triptalesImg,
    blurhash:"L1SPX|xvtn~q00t7_2Io00oe-pM|",
    tags: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Sentinell AI",
    description:
      "Sentinell.AI is an advanced zero-trust AI firewall designed to analyze and secure prompts before they reach Large Language Models. It actively prevents sensitive data leakage through real-time PII detection, rigorous policy enforcement, dynamic tokenization, and comprehensive semantic risk analysis.",
    code: "https://github.com/chaitanya02005/Sentinell-AI",
    image: sentinellVideo,
    blurhash:"L02~TTwJ4mbIeRtBRzf5DzWT%Pj]",
    tags: ["Python", "FastAPI", "AI/ML"]
  },
  {
    title: "Credit Risk System",
    description:
      "This end-to-end predictive analytics platform features an autonomous AI agent engineered specifically for comprehensive credit risk assessment. It leverages advanced machine learning models and Retrieval-Augmented Generation (RAG) to evaluate borrower profiles, mitigating financial risks with high accuracy.",
    code: "https://github.com//Credit_Risk_RAGSystem",
    image: "/credit_risk.png",
    blurhash:"LCQJl=?X~p-;^^IXIWV@-MN2IVfk",
    tags: ["Python", "RAG", "Streamlit"]
  }
];


const Projects = () => {

  const scrollLineRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2, 
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      smooth: true, 
    });
    window.lenis = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    gsap.registerPlugin(ScrollTrigger);
    const scrollTriggerInstance = gsap.to(scrollLineRef.current, {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    return () => {
      cancelAnimationFrame(rafId);
      scrollTriggerInstance.scrollTrigger?.kill();
      lenis.destroy();
      if (window.lenis === lenis) window.lenis = null;
    };
  }, []);

  return (
    
    <div className="relative flex flex-col items-center justify-center w-full py-20 px-4 overflow-hidden">
      
      <div
        ref={scrollLineRef}
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-b from-slate-400 to-slate-600 w-0 z-50"
      ></div>

      {/* Section Title */}
      <div className="relative z-10 mb-12 text-center">
        <h2 className="text-5xl sm:text-7xl font-bold tracking-tight bg-gradient-to-b from-slate-600 to-slate-900 bg-clip-text text-transparent">
          The Workshop.
        </h2>
        <p className="mt-6 text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-medium">
          Where ideas turn into reality. Here are a few things I've built.
        </p>
      </div>

      {/* Project Cards Marquee */}
      <div className="relative z-10 w-full overflow-hidden py-10 -my-10">
        <div className="flex w-max animate-marquee items-stretch">
          {/* First Set */}
          <div className="flex items-stretch gap-8 pr-8">
            {projects.map((project, index) => {

              return (
                <CardContainer key={`set1-${index}`} className="inter-var shrink-0 h-full">
                  <CardBody className="bg-white/40 relative group/card hover:shadow-2xl hover:bg-white/60 hover:shadow-slate-300/[0.5] border-white/50 w-[22rem] sm:w-[28rem] h-full flex flex-col rounded-xl p-6 border transition-all duration-500 backdrop-blur-xl">
                    <CardItem
                      translateZ="50"
                      className="text-xl font-bold text-slate-900 mb-3"
                    >
                      <span className="block">{project.title}</span>
                    </CardItem>
                    
                    {/* Tags */}
                    {project.tags && (
                      <CardItem translateZ="50" className="flex flex-wrap gap-2 mb-3">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-700 bg-white/60 border border-white/80 rounded-md backdrop-blur-md shadow-sm">
                            {tag}
                          </span>
                        ))}
                      </CardItem>
                    )}

                    <CardItem
                      as="p"
                      translateZ="60"
                      className="text-slate-500 text-sm"
                    >
                      {project.description}
                    </CardItem>
                    <CardItem translateZ="100" className="w-full mt-6">
                      <ProjectImage
                        image={project.image}
                        blurhash={project.blurhash}
                        alt={project.title}
                      />
                    </CardItem>
                    <div className="flex justify-end items-center mt-auto pt-6">
                      {project.code && (
                        <CardItem
                          translateZ={20}
                          as="a"
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 flex items-center gap-2"
                        >
                          <FaGithub size={14} /> View Code
                        </CardItem>
                      )}
                    </div>
                  </CardBody>
                </CardContainer>
              );
            })}
          </div>

          {/* Second Set (Duplicate for seamless loop) */}
          <div className="flex items-stretch gap-8 pr-8">
            {projects.map((project, index) => {

              return (
                <CardContainer key={`set2-${index}`} className="inter-var shrink-0 h-full">
                  <CardBody className="bg-white/40 relative group/card hover:shadow-2xl hover:bg-white/60 hover:shadow-slate-300/[0.5] border-white/50 w-[22rem] sm:w-[28rem] h-full flex flex-col rounded-xl p-6 border transition-all duration-500 backdrop-blur-xl">
                    <CardItem
                      translateZ="50"
                      className="text-xl font-bold text-slate-900 mb-3"
                    >
                      <span className="block">{project.title}</span>
                    </CardItem>
                    
                    {/* Tags */}
                    {project.tags && (
                      <CardItem translateZ="50" className="flex flex-wrap gap-2 mb-3">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-700 bg-white/60 border border-white/80 rounded-md backdrop-blur-md shadow-sm">
                            {tag}
                          </span>
                        ))}
                      </CardItem>
                    )}

                    <CardItem
                      as="p"
                      translateZ="60"
                      className="text-slate-500 text-sm"
                    >
                      {project.description}
                    </CardItem>
                    <CardItem translateZ="100" className="w-full mt-6">
                      <ProjectImage
                        image={project.image}
                        blurhash={project.blurhash}
                        alt={project.title}
                      />
                    </CardItem>
                    <div className="flex justify-end items-center mt-auto pt-6">
                      {project.code && (
                        <CardItem
                          translateZ={20}
                          as="a"
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 flex items-center gap-2"
                        >
                          <FaGithub size={14} /> View Code
                        </CardItem>
                      )}
                    </div>
                  </CardBody>
                </CardContainer>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
