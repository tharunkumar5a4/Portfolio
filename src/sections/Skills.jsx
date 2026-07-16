import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { Code2, Database, Layers, Cloud, GitBranch, Binary, Globe, FileCode, CheckCircle2 } from 'lucide-react';

const skillCategories = [
  {
    title: 'Backend & Core Systems',
    icon: <Code2 size={22} className="cat-icon" />,
    skills: [
      { name: 'Java', level: '90%', desc: 'OOPs, Collections, Multithreading' },
      { name: 'Spring Boot', level: '85%', desc: 'REST APIs, MVC, Security' },
      { name: 'Data Structures & Algorithms', level: '80%', desc: 'Problem Solving, Sorting, Trees' },
      { name: 'JDBC', level: '80%', desc: 'DB connection management' },
    ],
  },
  {
    title: 'Databases & Cloud',
    icon: <Database size={22} className="cat-icon" />,
    skills: [
      { name: 'MySQL', level: '85%', desc: 'Relational design, Joins, Triggers' },
      { name: 'SQL', level: '85%', desc: 'Queries optimization, Indexing' },
      { name: 'Cloud Computing', level: '70%', desc: 'AWS basics, Virtualization' },
    ],
  },
  {
    title: 'Frontend & Version Control',
    icon: <Layers size={22} className="cat-icon" />,
    skills: [
      { name: 'React', level: '75%', desc: 'Hooks, State, Context API' },
      { name: 'JavaScript', level: '80%', desc: 'ES6+, DOM Manipulation' },
      { name: 'HTML & CSS', level: '90%', desc: 'Semantic layouts, Flex/Grid' },
      { name: 'Git & GitHub', level: '85%', desc: 'Branches, PRs, Git actions' },
    ],
  },
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeader
          badge="Skills"
          title="Technical Capabilities"
          subtitle="A summary of programming languages, framework expertise, and technical modules I work with."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="skills-grid grid-3"
        >
          {skillCategories.map((cat, idx) => (
            <motion.div key={idx} variants={cardVariants} className="skills-category-card glass-card">
              <div className="category-header">
                {cat.icon}
                <h3>{cat.title}</h3>
              </div>

              <div className="skills-list">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-item">
                    <div className="skill-meta">
                      <div className="skill-name-wrapper">
                        <CheckCircle2 size={14} className="skill-check" />
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-level">{skill.level}</span>
                    </div>
                    <div className="skill-track">
                      <motion.div
                        className="skill-bar"
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.level }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                      />
                    </div>
                    <span className="skill-desc">{skill.desc}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .skills-section {
          position: relative;
        }

        .skills-category-card {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--glass-border);
        }

        .cat-icon {
          color: var(--color-primary);
        }

        .category-header h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }

        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 18px;
          flex-grow: 1;
        }

        .skill-item {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .skill-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .skill-name-wrapper {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .skill-check {
          color: var(--color-primary);
        }

        .skill-name {
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-primary);
        }

        .skill-level {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--color-secondary);
        }

        .skill-track {
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        :root.light .skill-track {
          background: rgba(0, 0, 0, 0.04);
        }

        .skill-bar {
          height: 100%;
          background: var(--gradient-accent);
          border-radius: var(--radius-full);
        }

        .skill-desc {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-left: 22px;
        }
      `}</style>
    </section>
  );
};

export default Skills;
