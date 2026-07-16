import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Show button when scrolled down
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Calculate scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // SVG parameters for the progress circle
  const radius = 20;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="back-to-top-btn glass-panel"
          aria-label="Scroll to top"
        >
          <svg className="progress-ring" width="48" height="48">
            <circle
              className="progress-ring-bg"
              stroke="var(--glass-border)"
              strokeWidth={strokeWidth}
              fill="transparent"
              r={radius}
              cx="24"
              cy="24"
            />
            <circle
              className="progress-ring-fill"
              stroke="var(--color-primary)"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              r={radius}
              cx="24"
              cy="24"
            />
          </svg>
          <div className="arrow-icon-wrapper">
            <ArrowUp size={18} />
          </div>

          <style>{`
            .back-to-top-btn {
              position: fixed;
              bottom: 30px;
              right: 30px;
              width: 48px;
              height: 48px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              z-index: 990;
              background-color: var(--glass-bg);
              border: 1px solid var(--glass-border);
              padding: 0;
              color: var(--text-primary);
              box-shadow: var(--shadow-lg);
            }

            .back-to-top-btn:hover {
              color: var(--color-primary);
              border-color: var(--color-primary);
            }

            .progress-ring {
              transform: rotate(-90deg);
              position: absolute;
              top: -1px;
              left: -1px;
            }

            .progress-ring-bg {
              transition: stroke var(--transition-fast);
            }

            .progress-ring-fill {
              transition: stroke-dashoffset 0.1s;
            }

            .arrow-icon-wrapper {
              position: relative;
              z-index: 2;
              display: flex;
              align-items: center;
              justify-content: center;
            }
          `}</style>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
