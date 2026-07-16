import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, Download } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';
import TypingEffect from '../components/TypingEffect';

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

        {/* Right Column - Code Mockup Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-image-container"
        >
          <div className="image-frame-glow" style={{ borderRadius: 'var(--radius-md)' }} />
          <div className="code-terminal-frame glass-panel">
            <div className="terminal-header">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
              <span className="terminal-title">Developer.java</span>
            </div>
            <div className="terminal-body">
              <span className="t-keyword">public class</span> <span className="t-class">Developer</span> &#123;
              <br />
              &nbsp;&nbsp;<span className="t-keyword">private String</span> name = <span className="t-string">"S Tharun Kumar"</span>;
              <br />
              &nbsp;&nbsp;<span className="t-keyword">private String</span> role = <span className="t-string">"Backend Developer"</span>;
              <br />
              &nbsp;&nbsp;<span className="t-keyword">private String[]</span> stack = &#123;
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="t-string">"Java"</span>, <span className="t-string">"Spring Boot"</span>, <span className="t-string">"MySQL"</span>, <span className="t-string">"Cloud"</span>
              <br />
              &nbsp;&nbsp;&#125;;
              <br />
              &nbsp;&nbsp;<span className="t-keyword">public void</span> <span className="t-method">code</span>() &#123;
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="t-type">System</span>.<span className="t-out">out</span>.println(<span className="t-string">"Scale systems!"</span>);
              <br />
              &nbsp;&nbsp;&#125;
              <br />
              &#125;
            </div>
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

        /* Terminal Card Styling */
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
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          filter: blur(24px);
          opacity: 0.35;
        }

        .code-terminal-frame {
          width: 380px;
          height: 280px;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          align-items: stretch;
          justify-content: flex-start;
          padding: 0;
          overflow: hidden;
          background: rgba(11, 15, 25, 0.85);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow-lg);
          font-family: 'Courier New', Courier, monospace;
          font-size: 0.8rem;
          color: #a7f3d0; /* Soft green code */
          text-align: left;
        }

        :root.light .code-terminal-frame {
          background: rgba(255, 255, 255, 0.9);
          color: #065f46;
        }

        .terminal-header {
          background: rgba(20, 27, 48, 0.5);
          padding: 10px 16px;
          display: flex;
          align-items: center;
          gap: 6px;
          border-bottom: 1px solid var(--glass-border);
        }

        .terminal-title {
          margin-left: auto;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .terminal-body {
          padding: 16px 20px;
          line-height: 1.6;
          overflow-y: auto;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
        }

        .dot-red { background: #ef4444; }
        .dot-yellow { background: #eab308; }
        .dot-green { background: #22c55e; }

        /* Code syntax highlighting */
        .t-keyword { color: #f472b6; font-weight: 600; }
        .t-class { color: #60a5fa; font-weight: 600; }
        .t-method { color: #fbbf24; }
        .t-string { color: #34d399; }
        .t-type { color: #38bdf8; }
        .t-out { color: #a78bfa; }

        :root.light .t-keyword { color: #d01760; }
        :root.light .t-class { color: #0250c5; }
        :root.light .t-method { color: #b45309; }
        :root.light .t-string { color: #047857; }
        :root.light .t-type { color: #0369a1; }
        :root.light .t-out { color: #6d28d9; }

        @media (max-width: 576px) {
          .code-terminal-frame {
            width: 300px;
            height: 240px;
            font-size: 0.7rem;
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
