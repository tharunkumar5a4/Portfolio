import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const loadingLogs = [
  { text: 'Initializing portfolio bootstrapper...', delay: 200 },
  { text: 'Loading React + Vite environment...', delay: 500 },
  { text: 'Establishing secure websocket connections...', delay: 900 },
  { text: 'Indexing Java backend capabilities (Spring Boot, MySQL)...', delay: 1300 },
  { text: 'Compiling Data Structures & Algorithms modules...', delay: 1700 },
  { text: 'Fetching profile data: S Tharun Kumar...', delay: 2100 },
  { text: 'Caching aesthetic layouts & glassmorphism system...', delay: 2500 },
  { text: 'System ready. Launching portfolio...', delay: 2800 },
];

const LoadingScreen = ({ onComplete }) => {
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Log animations
    loadingLogs.forEach((log) => {
      const timer = setTimeout(() => {
        setLogs((prev) => [...prev, log.text]);
      }, log.delay);
      return () => clearTimeout(timer);
    });

    // Progress percentage loader
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            onComplete();
          }, 600); // Small pause after reaching 100%
          return 100;
        }
        // Accelerates randomly for a natural feel
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 150);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <div className="loader-overlay">
      <div className="loader-box glass-panel">
        <div className="loader-header">
          <div className="loader-dots">
            <span className="dot dot-red"></span>
            <span className="dot dot-yellow"></span>
            <span className="dot dot-green"></span>
          </div>
          <div className="loader-title">tharun-kumar-portfolio-cmd</div>
        </div>
        <div className="loader-body">
          <div className="logs-container">
            {logs.map((log, index) => (
              <div key={index} className="log-line">
                <span className="log-prompt">$</span> {log}
              </div>
            ))}
          </div>
          <div className="progress-section">
            <div className="progress-meta">
              <span className="progress-label">BUILD PROGRESS</span>
              <span className="progress-pct">{progress}%</span>
            </div>
            <div className="progress-bar-track">
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .loader-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: #060913;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 20px;
        }

        .loader-box {
          width: 100%;
          max-width: 600px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          overflow: hidden;
          background: #0c1020;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
        }

        .loader-header {
          background: #141b30;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .loader-dots {
          display: flex;
          gap: 8px;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          display: inline-block;
        }

        .dot-red { background: #ef4444; }
        .dot-yellow { background: #eab308; }
        .dot-green { background: #22c55e; }

        .loader-title {
          margin-left: 20px;
          font-family: monospace;
          font-size: 0.85rem;
          color: #94a3b8;
        }

        .loader-body {
          padding: 24px;
          font-family: 'Courier New', Courier, monospace;
          font-size: 0.9rem;
          color: #38bdf8;
          text-align: left;
        }

        .logs-container {
          min-height: 200px;
          max-height: 250px;
          overflow-y: auto;
          margin-bottom: 30px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        /* Hide scrollbar for logs */
        .logs-container::-webkit-scrollbar {
          width: 4px;
        }
        .logs-container::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
        }

        .log-line {
          animation: fade-in 0.2s ease forwards;
          color: #a7f3d0;
          word-break: break-all;
        }

        .log-prompt {
          color: #3b82f6;
          user-select: none;
          margin-right: 8px;
        }

        .progress-section {
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 20px;
        }

        .progress-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          font-weight: bold;
          margin-bottom: 8px;
          color: #94a3b8;
        }

        .progress-bar-track {
          height: 8px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #6366f1, #06b6d4);
          border-radius: 4px;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
