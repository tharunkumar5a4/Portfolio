import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { Code2, Database, Layers, CheckCircle2 } from 'lucide-react';

const skillCategories = [
  {
    title: 'Backend & Core Systems',
    icon: <Code2 size={22} className="cat-icon" />,
    skills: [
      { name: 'Java', desc: 'OOPs, Collections Framework, Multithreading' },
      { name: 'Spring Boot', desc: 'REST APIs, MVC Design, Security Modules' },
      { name: 'Data Structures & Algorithms', desc: 'Problem Solving, Sorting, Trees, Graphs' },
      { name: 'JDBC', desc: 'Database connection & transaction management' },
    ],
  },
  {
    title: 'Databases & Cloud',
    icon: <Database size={22} className="cat-icon" />,
    skills: [
      { name: 'MySQL', desc: 'Relational schema design, Joins, Triggers, Views' },
      { name: 'SQL', desc: 'Queries optimization, Indexing mechanisms' },
      { name: 'Cloud Computing', desc: 'AWS basics, Virtualization, Cloud storage infrastructure' },
    ],
  },
  {
    title: 'Frontend & Version Control',
    icon: <Layers size={22} className="cat-icon" />,
    skills: [
      { name: 'JavaScript', desc: 'ES6+ standards, DOM manipulation, Async/Await' },
      { name: 'HTML & CSS', desc: 'Semantic layouts, Flexbox/Grid systems, Responsive design' },
      { name: 'Git & GitHub', desc: 'Version control workflows, Branches, Pull Requests' },
    ],
  },
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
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
                        <CheckCircle2 size={16} className="skill-check" />
                        <span className="skill-name">{skill.name}</span>
                      </div>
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
          margin-bottom: 20px;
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
          gap: 16px;
          flex-grow: 1;
        }

        .skill-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
          text-align: left;
        }

        .skill-meta {
          display: flex;
          align-items: center;
        }

        .skill-name-wrapper {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .skill-check {
          color: var(--color-primary);
          flex-shrink: 0;
        }

        .skill-name {
          font-weight: 600;
          font-size: 1rem;
          color: var(--text-primary);
        }

        .skill-desc {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-left: 24px;
          line-height: 1.4;
        }
      `}</style>
    </section>
  );
};

export default Skills;
