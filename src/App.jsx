import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Loader from './components/Loader';
import EnterScreen from './components/EnterScreen';
import Footer from './components/Footer';
import Skills from './components/Skills';
import NotFound from './components/NotFound';
import AnimatedBackground from './components/AnimatedBackground';
import ScrollToTop from './components/ScrollToTop';
import { Helmet } from 'react-helmet-async';

function App() {
  const [started, setStarted] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [initialCheckDone, setInitialCheckDone] = useState(false);

useEffect(() => {
  const isBot = /bot|crawl|spider|slurp|bing/i.test(navigator.userAgent);
  const isHome = window.location.pathname === '/';
  const alreadyVisited = sessionStorage.getItem('alreadyVisited');

  if (isBot) {
    setStarted(true);
  } else if (isHome && !alreadyVisited) {
    setStarted(false);
  } else {
    setStarted(true);
  }
  setInitialCheckDone(true);
}, []);

useEffect(() => {
  const warmUpServer = async () => {
    try {
      await fetch("https://portfolio-m60v.onrender.com/health");
      console.log(" Backend warmed up");
    } catch (err) {
      console.error("Backend warm-up failed:", err);
    }
  };

  warmUpServer();
}, []);

useEffect(() => {
  const checkAIHealth = async () => {
    try {
      await fetch(`${import.meta.env.VITE_AI_SERVICE_URL}/health`);
      console.log("AI service health check completed");
    } catch (err) {
      console.error("AI service health check failed:", err);
    }
  };

  checkAIHealth();
}, []);

  const handleStart = () => {
    sessionStorage.setItem('alreadyVisited', 'true');
    setStarted(true);
    setShowLoader(true);
  };

  if (!initialCheckDone) return null;

  return (
    <>
      {/* Global SEO Metadata */}
      <Helmet>
        <title>Chaitanya Reddy</title>
        <meta name="description" content="Official portfolio of Chaitanya Reddy, a full stack developer skilled in React, Node.js, and passionate about AI/ML. Explore projects, skills, and experience." />
        <meta property="og:title" content="Chaitanya Reddy | Full Stack Developer" />
        <meta property="og:description" content="Official portfolio of Chaitanya Reddy, a full stack developer skilled in React, Node.js, and passionate about AI/ML." />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Chaitanya Reddy's Portfolio" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@IAMCHAITANYAREDDY" />
        <meta name="twitter:title" content="Chaitanya Reddy | Full Stack Developer" />
        <meta name="twitter:description" content="Official portfolio of Chaitanya Reddy, a full stack developer skilled in React, Node.js, and passionate about AI/ML." />

        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Chaitanya Reddy",
              "sameAs": [
                "https://github.com/chaitanya02005",
                "https://www.linkedin.com/in/chaitanya02005/",
                "https://leetcode.com/u/chaitanya02005/",
              ],
              "description": "Chaitanya Reddy is a passionate full-stack developer specializing in React and modern web technologies, with expertise in AI and machine learning, based in Rajamahendravaram, Andhra Pradesh, India."
            }
          `}
        </script>
      </Helmet>

      {/* UI Flow */}
      {!started ? (
        <EnterScreen onEnter={handleStart} />
      ) : showLoader ? (
        <Loader onComplete={() => setShowLoader(false)} />
      ) : (
        <Router>
          <div className="min-h-screen flex flex-col relative">
            <AnimatedBackground />
            <ScrollToTop />
            <Navbar />
            <Routes>
              <Route path="/" element={
                <main className="flex flex-col w-full relative z-10">
                  <div id="home"><Hero /></div>
                  <div id="about"><About /></div>
                  <div id="skills"><Skills /></div>
                  <div id="projects"><Projects /></div>
                  <div id="contact"><Contact /></div>
                </main>
              } />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      )}
    </>
  );
}

export default App;
