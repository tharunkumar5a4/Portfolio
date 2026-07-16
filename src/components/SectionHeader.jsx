import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ badge, title, subtitle }) => {
  return (
    <div className="section-header-container">
      {badge && (
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="section-badge"
        >
          {badge}
        </motion.span>
      )}
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="section-title"
      >
        {title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, width: 0 }}
        whileInView={{ opacity: 1, width: '80px' }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="section-underline"
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="section-subtitle"
        >
          {subtitle}
        </motion.p>
      )}

      <style>{`
        .section-header-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 60px;
          position: relative;
          z-index: 1;
        }

        .section-badge {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-primary);
          background: rgba(99, 102, 241, 0.1);
          padding: 6px 16px;
          border-radius: var(--radius-full);
          border: 1px solid rgba(99, 102, 241, 0.15);
          margin-bottom: 16px;
          display: inline-block;
        }

        :root.light .section-badge {
          background: rgba(79, 70, 229, 0.08);
          border-color: rgba(79, 70, 229, 0.12);
        }

        .section-title {
          font-size: 2.5rem;
          line-height: 1.2;
          margin-bottom: 16px;
        }

        @media (max-width: 768px) {
          .section-title {
            font-size: 2rem;
          }
        }

        .section-underline {
          height: 4px;
          background: var(--gradient-accent);
          border-radius: var(--radius-full);
          margin-bottom: 20px;
        }

        .section-subtitle {
          font-size: 1.1rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .section-subtitle {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default SectionHeader;
