import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, Download } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';
import TypingEffect from '../components/TypingEffect';
import profileImg from '../assets/profile.png';

const Hero = () => {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      window.scrollTo({
        top: contactSection.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="section hero-section">
      {/* Ambient background glows */}
      <div className="ambient-glow" style={{ top: '10%', left: '10%' }} />
      <div className="ambient-glow-secondary" style={{ bottom: '20%', right: '10%' }} />

      <div className="container hero-container">
        {/* Left Column - Intro info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <span className="hero-greeting">Hello, I'm</span>
          
          <h1 className="hero-name">
            S Tharun Kumar
          </h1>
          
          <h2 className="hero-role">
            Passion for <TypingEffect words={['Java Backend Development', 'Spring Boot Systems', 'Full Stack Engineering', 'Algorithmic Problem Solving']} />
          </h2>
          
          <p className="hero-desc">
            Computer Science Engineering Student from Andhra Pradesh, India. Specializing in crafting high-performance backend systems with Java, Spring Boot, and MySQL while building modern, interactive frontend experiences.
          </p>

          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary" onClick={handleScrollToContact}>
              <Mail size={18} /> Contact Me
            </a>
            
            <a
              href="/resume.pdf"
              download="S_Tharun_Kumar_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right Column - Profile Image Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-image-container"
        >
          <div className="image-frame-glow" />
          <div className="image-frame glass-panel">
            <img
              src={profileImg}
              alt="S Tharun Kumar - Java Backend Developer"
              className="hero-profile-img"
            />
          </div>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="scroll-mouse"
        >
          <span className="mouse-wheel" />
        </motion.div>
        <span className="scroll-text">Scroll Down</span>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 100px;
          padding-bottom: 60px;
          overflow: hidden;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
          z-index: 2;
        }

        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
          }
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        @media (max-width: 992px) {
          .hero-content {
            align-items: center;
          }
        }

        .hero-greeting {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--color-primary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 12px;
        }

        .hero-name {
          font-size: 3.8rem;
          line-height: 1.1;
          margin-bottom: 16px;
          font-weight: 800;
          background: linear-gradient(135deg, var(--text-primary) 30%, var(--text-secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @media (max-width: 768px) {
          .hero-name {
            font-size: 2.8rem;
          }
        }

        .hero-role {
          font-size: 1.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 24px;
          height: 40px; /* Give room for typewriter */
        }

        @media (max-width: 768px) {
          .hero-role {
            font-size: 1.4rem;
            height: 60px;
          }
        }

        .hero-desc {
          font-size: 1.1rem;
          color: var(--text-secondary);
          max-width: 580px;
          margin-bottom: 36px;
          line-height: 1.7;
        }

        .hero-ctas {
          display: flex;
          gap: 16px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .hero-socials {
          display: flex;
          gap: 16px;
        }

        .social-icon-link {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .social-icon-link:hover {
          color: var(--color-primary);
          border-color: var(--color-primary);
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(99, 102, 241, 0.2);
        }

        /* Image styling */
        .hero-image-container {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .image-frame-glow {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          filter: blur(24px);
          opacity: 0.4;
          animation: blob-morph 8s infinite alternate ease-in-out;
        }

        .image-frame {
          position: relative;
          padding: 10px;
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          overflow: hidden;
          width: 320px;
          height: 320px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: blob-morph 8s infinite alternate ease-in-out;
          border: 2px solid var(--glass-border);
          box-shadow: var(--shadow-lg);
        }

        @media (max-width: 576px) {
          .image-frame {
            width: 260px;
            height: 260px;
          }
        }

        .hero-profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          animation: blob-morph 8s infinite alternate ease-in-out;
        }

        @keyframes blob-morph {
          0% {
            border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          }
          50% {
            border-radius: 50% 50% 30% 70% / 50% 60% 40% 50%;
          }
          100% {
            border-radius: 60% 40% 60% 40% / 40% 50% 50% 60%;
          }
        }

        /* Scroll indicator */
        .scroll-indicator {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: var(--text-muted);
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .scroll-indicator {
            display: none;
          }
        }

        .scroll-mouse {
          width: 24px;
          height: 40px;
          border: 2px solid var(--glass-border);
          border-radius: var(--radius-full);
          position: relative;
          display: flex;
          justify-content: center;
        }

        .mouse-wheel {
          width: 4px;
          height: 8px;
          background-color: var(--color-primary);
          border-radius: var(--radius-full);
          position: absolute;
          top: 6px;
        }

        .scroll-text {
          font-family: var(--font-heading);
          font-weight: 600;
          letter-spacing: 0.05em;
        }
      `}</style>
    </section>
  );
};

export default Hero;
