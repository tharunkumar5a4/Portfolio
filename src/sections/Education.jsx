import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { Calendar, Award, BookOpen, MapPin, Building } from 'lucide-react';

const Education = () => {
  const educationTimeline = [
    {
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'Kuppam Engineering College (KEC)',
      location: 'Kuppam, Andhra Pradesh, India',
      period: '2022 - Present (Expected Graduation: 2026)',
      grade: 'CGPA: 7.8/10.0 (Current)',
      details: [
        'Core Focus: Software Engineering, DBMS, OOPs, Computer Networks, and Cloud Architectures.',
        'Actively involved in college technical clubs, organizing coding workshops and hackathons.',
        'Completed major project components in Java programming and Deep Learning frameworks.'
      ],
      highlights: ['Academic Excellence Award', 'Lead Technical Student Coordinator']
    }
  ];

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <SectionHeader
          badge="Education"
          title="Academic Background"
          subtitle="My educational journey and active learning foundations in computer science."
        />

        <div className="timeline-container">
          {educationTimeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="timeline-card glass-card"
            >
              {/* Left Timeline Indicator Bar */}
              <div className="timeline-indicator-col">
                <div className="timeline-dot">
                  <BookOpen size={16} />
                </div>
                <div className="timeline-line" />
              </div>

              {/* Card Details Content */}
              <div className="timeline-content-col">
                <div className="timeline-card-header">
                  <div>
                    <h3 className="timeline-degree">{item.degree}</h3>
                    <div className="timeline-inst-row">
                      <Building size={14} className="timeline-icon-inline" />
                      <span className="timeline-institution">{item.institution}</span>
                    </div>
                  </div>
                  <div className="timeline-period-badge">
                    <Calendar size={14} /> {item.period}
                  </div>
                </div>

                <div className="timeline-card-meta">
                  <div className="meta-item">
                    <MapPin size={14} /> <span>{item.location}</span>
                  </div>
                  <div className="meta-item grade-highlight">
                    <Award size={14} /> <span>{item.grade}</span>
                  </div>
                </div>

                <div className="timeline-card-body">
                  <ul className="timeline-details-list">
                    {item.details.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>

                  {item.highlights && item.highlights.length > 0 && (
                    <div className="timeline-highlights">
                      <h5>Key Academic Roles & Honors:</h5>
                      <div className="highlights-badges">
                        {item.highlights.map((h, hIdx) => (
                          <span key={hIdx} className="highlight-badge">
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .education-section {
          background-color: rgba(255, 255, 255, 0.01);
        }

        .timeline-container {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
        }

        .timeline-card {
          display: flex;
          gap: 24px;
          text-align: left;
          position: relative;
          padding: 30px;
        }

        @media (max-width: 600px) {
          .timeline-card {
            flex-direction: column;
            gap: 16px;
            padding: 20px;
          }
        }

        /* Timeline Graphics */
        .timeline-indicator-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }

        @media (max-width: 600px) {
          .timeline-indicator-col {
            display: none;
          }
        }

        .timeline-dot {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(99, 102, 241, 0.15);
          border: 2px solid var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-primary);
          z-index: 2;
          box-shadow: 0 0 10px var(--glow-primary);
        }

        .timeline-line {
          width: 2px;
          flex-grow: 1;
          background: linear-gradient(to bottom, var(--color-primary), rgba(99, 102, 241, 0.05));
          margin-top: 8px;
        }

        /* Content Columns */
        .timeline-content-col {
          flex-grow: 1;
        }

        .timeline-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 12px;
        }

        .timeline-degree {
          font-size: 1.4rem;
          color: var(--text-primary);
          font-weight: 700;
        }

        .timeline-inst-row {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-secondary);
          margin-top: 4px;
          font-weight: 500;
        }

        .timeline-icon-inline {
          color: var(--text-muted);
        }

        .timeline-period-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--color-primary);
          background: rgba(99, 102, 241, 0.08);
          padding: 6px 14px;
          border-radius: var(--radius-full);
          border: 1px solid rgba(99, 102, 241, 0.15);
        }

        :root.light .timeline-period-badge {
          background: rgba(79, 70, 229, 0.06);
          border-color: rgba(79, 70, 229, 0.12);
        }

        .timeline-card-meta {
          display: flex;
          gap: 20px;
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .grade-highlight {
          color: var(--color-secondary);
          font-weight: 600;
        }

        .timeline-card-body {
          border-top: 1px solid var(--glass-border);
          padding-top: 20px;
        }

        .timeline-details-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 20px;
        }

        .timeline-details-list li {
          font-size: 0.95rem;
          color: var(--text-secondary);
          position: relative;
          padding-left: 18px;
          line-height: 1.6;
        }

        .timeline-details-list li::before {
          content: '•';
          color: var(--color-primary);
          font-weight: bold;
          position: absolute;
          left: 4px;
          top: 0;
        }

        .timeline-highlights h5 {
          font-size: 0.9rem;
          color: var(--text-primary);
          margin-bottom: 10px;
        }

        .highlights-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .highlight-badge {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
          padding: 4px 12px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--glass-border);
        }

        :root.light .highlight-badge {
          background: rgba(0, 0, 0, 0.02);
        }
      `}</style>
    </section>
  );
};

export default Education;
