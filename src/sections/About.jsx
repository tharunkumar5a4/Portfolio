import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { User, Code2, Database, Brain, Sparkles, GraduationCap } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeader
          badge="About Me"
          title="Getting to Know Me"
          subtitle="A look into my academic journey, core passions, and long-term career aspirations."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="about-grid"
        >
          {/* Objective Statement Card */}
          <motion.div variants={cardVariants} className="about-main-card glass-card">
            <div className="card-icon-header">
              <Sparkles className="objective-icon" size={28} />
              <h3>Career Objective</h3>
            </div>
            <p className="objective-text">
              Highly motivated Computer Science Engineering student aspiring to kickstart a professional career as a Java Backend Developer. Driven to leverage academic knowledge of Object-Oriented Programming, Data Structures, and Software Development life cycles to build robust, secure, and scalable backend applications that solve real-world problems.
            </p>
          </motion.div>

          {/* Details & Attributes Grids */}
          <div className="about-details-grid">
            <motion.div variants={cardVariants} className="detail-card glass-panel">
              <GraduationCap className="detail-icon" size={24} />
              <div className="detail-info">
                <h4>Academic Background</h4>
                <p>Final-year Computer Science Engineering Student at Kuppam Engineering College, Andhra Pradesh.</p>
              </div>
            </motion.div>

            <motion.div variants={cardVariants} className="detail-card glass-panel">
              <Code2 className="detail-icon" size={24} />
              <div className="detail-info">
                <h4>Backend Focus</h4>
                <p>Passionate about crafting APIs, database integration, and microservices using Java & Spring Boot.</p>
              </div>
            </motion.div>

            <motion.div variants={cardVariants} className="detail-card glass-panel">
              <Database className="detail-icon" size={24} />
              <div className="detail-info">
                <h4>Database Architecture</h4>
                <p>Proficient in relational databases, transaction queries, and data indexing using MySQL and SQL.</p>
              </div>
            </motion.div>

            <motion.div variants={cardVariants} className="detail-card glass-panel">
              <Brain className="detail-icon" size={24} />
              <div className="detail-info">
                <h4>Problem Solving</h4>
                <p>Active learner of Data Structures and Algorithms with a focus on writing optimized, readable code.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .about-section {
          background-color: rgba(255, 255, 255, 0.01);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          align-items: stretch;
        }

        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Main Objective Card */
        .about-main-card {
          display: flex;
          flex-direction: column;
          justify-content: center;
          height: 100%;
        }

        .card-icon-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .objective-icon {
          color: var(--color-primary);
        }

        .objective-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--text-secondary);
        }

        /* Details Grid */
        .about-details-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (max-width: 576px) {
          .about-details-grid {
            grid-template-columns: 1fr;
          }
        }

        .detail-card {
          display: flex;
          gap: 20px;
          padding: 20px;
          border-radius: var(--radius-md);
          align-items: flex-start;
        }

        .detail-icon {
          color: var(--color-primary);
          background: rgba(99, 102, 241, 0.08);
          padding: 10px;
          border-radius: var(--radius-sm);
          flex-shrink: 0;
          box-sizing: content-box;
        }

        :root.light .detail-icon {
          background: rgba(79, 70, 229, 0.06);
        }

        .detail-info h4 {
          font-size: 1.1rem;
          margin-bottom: 6px;
          color: var(--text-primary);
        }

        .detail-info p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
      `}</style>
    </section>
  );
};

export default About;
