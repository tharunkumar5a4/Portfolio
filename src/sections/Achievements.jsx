import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { Award, ShieldCheck, Terminal, Lightbulb, Users, CheckCircle } from 'lucide-react';

const certificates = [
  {
    title: 'Java Programming Foundations',
    issuer: 'Oracle Academy / Coursera',
    date: '2024',
    type: 'certification',
    desc: 'Comprehensive training covering Object-Oriented Principles, data structures, exception handling, file IO, and multi-threading in Java.',
    skills: ['OOPs', 'Java SE', 'Collections API']
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services',
    date: '2024',
    type: 'certification',
    desc: 'Introduction to cloud concepts, AWS core services, architecture, security, and billing, laying the foundation for cloud hosting.',
    skills: ['AWS Cloud', 'EC2', 'S3 Architecture']
  },
  {
    title: 'Full Stack Java Training Program',
    issuer: 'Naresh i Technologies',
    date: '2024',
    type: 'training',
    desc: 'Intensive industrial training focusing on Advanced Java (Servlets, JSP), Hibernate ORM, and Spring Boot framework integration.',
    skills: ['Spring Boot', 'Hibernate', 'REST APIs']
  },
  {
    title: 'Advanced Web Development Workshop',
    issuer: 'KEC Technical Club',
    date: '2023',
    type: 'workshop',
    desc: 'Hands-on bootcamp building responsive interfaces using modern JavaScript (ES6+), CSS Grid/Flexbox, and React application layouts.',
    skills: ['JavaScript ES6', 'React Hooks', 'CSS Variables']
  }
];

const Achievements = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'certification':
        return <ShieldCheck className="achieve-card-icon text-cert" size={24} />;
      case 'training':
        return <Terminal className="achieve-card-icon text-train" size={24} />;
      case 'workshop':
        return <Lightbulb className="achieve-card-icon text-work" size={24} />;
      default:
        return <Award className="achieve-card-icon" size={24} />;
    }
  };

  return (
    <section id="certificates" className="section achievements-section">
      <div className="container">
        <SectionHeader
          badge="Credentials"
          title="Achievements & Certifications"
          subtitle="A collection of professional certifications, technical trainings, and developmental workshops I have completed."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="achievements-grid grid-2"
        >
          {certificates.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
              className="achieve-card glass-card"
            >
              <div className="achieve-card-header">
                <div className="achieve-title-wrapper">
                  {getIcon(cert.type)}
                  <div>
                    <h3 className="achieve-title">{cert.title}</h3>
                    <span className="achieve-issuer">{cert.issuer}</span>
                  </div>
                </div>
                <span className="achieve-date">{cert.date}</span>
              </div>
              
              <p className="achieve-desc">{cert.desc}</p>
              
              <div className="achieve-tags">
                {cert.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="achieve-tag-badge">
                    <CheckCircle size={10} className="tag-check-icon" /> {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .achievements-section {
          position: relative;
        }

        .achieve-card {
          text-align: left;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }

        .achieve-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
          gap: 12px;
        }

        .achieve-title-wrapper {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }

        .achieve-card-icon {
          padding: 8px;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.05);
          flex-shrink: 0;
          box-sizing: content-box;
        }

        :root.light .achieve-card-icon {
          background: rgba(0, 0, 0, 0.03);
        }

        .text-cert {
          color: var(--color-primary);
        }

        .text-train {
          color: var(--color-secondary);
        }

        .text-work {
          color: #eab308;
        }

        .achieve-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
        }

        .achieve-issuer {
          font-size: 0.85rem;
          color: var(--text-secondary);
          display: block;
          margin-top: 4px;
          font-weight: 500;
        }

        .achieve-date {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--color-primary);
          background: rgba(99, 102, 241, 0.08);
          padding: 4px 10px;
          border-radius: var(--radius-full);
          border: 1px solid rgba(99, 102, 241, 0.15);
          white-space: nowrap;
        }

        :root.light .achieve-date {
          background: rgba(79, 70, 229, 0.06);
          border-color: rgba(79, 70, 229, 0.12);
        }

        .achieve-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .achieve-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .achieve-tag-badge {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--glass-border);
          padding: 3px 8px;
          border-radius: var(--radius-sm);
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        :root.light .achieve-tag-badge {
          background: rgba(0, 0, 0, 0.01);
        }

        .tag-check-icon {
          color: var(--color-secondary);
        }
      `}</style>
    </section>
  );
};

export default Achievements;
