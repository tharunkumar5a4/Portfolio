import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import ClockWidget from '../components/ClockWidget';
import TicTacToe from '../components/TicTacToe';
import { ExternalLink, Play, X, Code, ShieldCheck, Zap } from 'lucide-react';
import { Github } from '../components/BrandIcons';

const projectsList = [
  {
    id: 'crop-vision',
    title: 'AI Crop Vision',
    type: 'Deep Learning / Agritech',
    desc: 'An AI-powered web platform designed to detect crop diseases from uploaded leaf images. Built using deep learning models, it classifies leaf symptoms and provides treatment recommendations, helping farmers make informed agricultural decisions.',
    techs: ['Python', 'TensorFlow/Keras', 'Flask', 'MySQL', 'TailwindCSS'],
    github: 'https://github.com',
    demoUrl: '#',
    hasWidget: false,
    stat: 'Deep Learning Model',
  },
  {
    id: 'course-reg',
    title: 'Student Course Registration System',
    type: 'Backend Enterprise App',
    desc: 'A robust university course registration portal built on microservice concepts. Handles secure student auth, concurrent course enrollment limits, database transaction locking to prevent over-enrollment, and class roster generation.',
    techs: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'ThymeLeaf', 'Git'],
    github: 'https://github.com',
    demoUrl: '#',
    hasWidget: false,
    stat: 'Spring Boot REST API',
  },
  {
    id: 'digital-clock',
    title: 'Interactive Digital Clock Hub',
    type: 'Frontend Utility Widget',
    desc: 'A modern, beautiful glassmorphism dashboard that features a live high-precision clock, an interactive alarm system with popups, and a fully functional stopwatch with lap splits. Experience it live below!',
    techs: ['JavaScript', 'CSS Modules', 'Lucide Icons', 'HTML5', 'Framer Motion'],
    github: 'https://github.com',
    demoUrl: 'live',
    hasWidget: true,
    widget: <ClockWidget />,
    stat: 'Fully Interactive Widget',
  },
  {
    id: 'tictactoe-game',
    title: 'Smart Tic Tac Toe',
    type: 'Game Engineering / AI',
    desc: 'An interactive Tic Tac Toe game featuring classic two-player local matches and a single-player mode against a smart CPU bot. The bot is powered by minimax-based defensive heuristics that block immediate threats.',
    techs: ['JavaScript', 'Vanilla CSS', 'Framer Motion', 'State Management'],
    github: 'https://github.com',
    demoUrl: 'live',
    hasWidget: true,
    widget: <TicTacToe />,
    stat: 'Playable AI Opponent',
  },
];

const Projects = () => {
  const [activeWidget, setActiveWidget] = useState(null);

  const openWidget = (project) => {
    if (project.hasWidget) {
      setActiveWidget(project);
    }
  };

  const closeWidget = () => {
    setActiveWidget(null);
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeader
          badge="My Portfolio"
          title="Featured Projects"
          subtitle="Explore some of my core works, featuring backend service applications, machine learning, and interactive frontend widgets."
        />

        <div className="projects-grid grid-2">
          {projectsList.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="project-card glass-card"
            >
              <div className="project-card-header">
                <span className="project-type">{project.type}</span>
                <span className="project-stat-badge">{project.stat}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              
              <p className="project-desc">{project.desc}</p>

              <div className="project-techs">
                {project.techs.map((tech, idx) => (
                  <span key={idx} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary project-btn-icon"
                  title="View Source on GitHub"
                >
                  <Github size={16} /> Source Code
                </a>

                {project.hasWidget ? (
                  <button
                    onClick={() => openWidget(project)}
                    className="btn btn-primary project-btn-action"
                  >
                    <Play size={16} /> Launch Demo
                  </button>
                ) : (
                  <a
                    href={project.demoUrl}
                    className="btn btn-secondary disabled-demo"
                    onClick={(e) => e.preventDefault()}
                    title="Live demo link placeholder"
                  >
                    <ExternalLink size={16} /> Demo Link
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal overlay for interactive widgets */}
      <AnimatePresence>
        {activeWidget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="widget-modal-overlay"
            onClick={closeWidget}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="widget-modal-box glass-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="widget-modal-header">
                <div>
                  <h3 className="widget-modal-title">{activeWidget.title}</h3>
                  <p className="widget-modal-subtitle">{activeWidget.type}</p>
                </div>
                <button
                  className="widget-modal-close"
                  onClick={closeWidget}
                  aria-label="Close demo"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="widget-modal-body">
                {activeWidget.widget}
              </div>

              <div className="widget-modal-footer">
                <span className="footer-notes">Built with Vanilla JS Logic & Custom CSS Variables</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .projects-section {
          background-color: rgba(255, 255, 255, 0.005);
        }

        .project-card {
          display: flex;
          flex-direction: column;
          text-align: left;
          height: 100%;
        }

        .project-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .project-type {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--color-primary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .project-stat-badge {
          font-size: 0.75rem;
          padding: 3px 8px;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          border: 1px solid var(--glass-border);
        }

        :root.light .project-stat-badge {
          background: rgba(0, 0, 0, 0.03);
        }

        .project-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 14px;
          color: var(--text-primary);
        }

        .project-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 24px;
          flex-grow: 1;
        }

        .project-techs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }

        .tech-badge {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: var(--radius-sm);
          background: rgba(99, 102, 241, 0.06);
          color: var(--color-primary);
          border: 1px solid rgba(99, 102, 241, 0.12);
        }

        :root.light .tech-badge {
          background: rgba(79, 70, 229, 0.04);
        }

        .project-actions {
          display: flex;
          gap: 12px;
        }

        .project-btn-icon, .project-btn-action {
          flex: 1;
          font-size: 0.85rem;
          padding: 10px 16px;
        }

        .disabled-demo {
          cursor: not-allowed;
          opacity: 0.6;
        }

        /* Modal styling */
        .widget-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(6, 9, 19, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1050;
          padding: 20px;
          backdrop-filter: blur(8px);
          overflow-y: auto;
        }

        .widget-modal-box {
          width: 100%;
          max-width: 500px;
          max-height: 90vh;
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: var(--shadow-lg);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: var(--bg-secondary);
        }

        .widget-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 14px;
        }

        .widget-modal-title {
          font-size: 1.3rem;
          color: var(--text-primary);
        }

        .widget-modal-subtitle {
          font-size: 0.8rem;
          color: var(--color-primary);
          font-weight: 600;
          text-transform: uppercase;
        }

        .widget-modal-close {
          color: var(--text-secondary);
          cursor: pointer;
          padding: 6px;
          border-radius: 50%;
          transition: all var(--transition-fast);
        }

        .widget-modal-close:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
        }

        .widget-modal-body {
          flex-grow: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow-y: auto;
          padding: 10px 0;
        }

        .widget-modal-footer {
          margin-top: 20px;
          border-top: 1px solid var(--glass-border);
          padding-top: 14px;
          text-align: center;
        }

        .footer-notes {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
      `}</style>
    </section>
  );
};

export default Projects;
