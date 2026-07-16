import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { FileText, Download, Briefcase, GraduationCap, Award, Mail } from 'lucide-react';

const Resume = () => {
  return (
    <section id="resume" className="section resume-section">
      <div className="container">
        <SectionHeader
          badge="Curriculum Vitae"
          title="Professional Resume"
          subtitle="Preview my professional qualifications and download the detailed resume document."
        />

        <div className="resume-layout">
          {/* Visual CV Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="resume-preview-card glass-card"
          >
            {/* CV Header */}
            <div className="cv-header">
              <div className="cv-title-block">
                <h4>S Tharun Kumar</h4>
                <span>Java Backend Developer | CSE Student</span>
              </div>
              <div className="cv-contact-block">
                <span>Andhra Pradesh, India</span>
                <span>stharun.dev@email.com</span>
              </div>
            </div>

            {/* CV Grid */}
            <div className="cv-grid">
              {/* Left Column: Education & Achievements */}
              <div className="cv-col">
                <div className="cv-section">
                  <div className="cv-section-title">
                    <GraduationCap size={16} /> <h5>Education</h5>
                  </div>
                  <div className="cv-item">
                    <span className="cv-item-date">2022 - 2026</span>
                    <span className="cv-item-name">B.Tech Computer Science Engineering</span>
                    <span className="cv-item-org">Kuppam Engineering College</span>
                    <span className="cv-item-grade">Grade: 7.8 CGPA</span>
                  </div>
                </div>

                <div className="cv-section">
                  <div className="cv-section-title">
                    <Award size={16} /> <h5>Certifications</h5>
                  </div>
                  <div className="cv-item">
                    <span className="cv-item-name">Java Programming Foundations</span>
                    <span className="cv-item-org">Oracle Academy</span>
                  </div>
                  <div className="cv-item" style={{ marginTop: '8px' }}>
                    <span className="cv-item-name">AWS Cloud Practitioner Essentials</span>
                    <span className="cv-item-org">Amazon Web Services</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Experience/Projects & Core Skills */}
              <div className="cv-col">
                <div className="cv-section">
                  <div className="cv-section-title">
                    <Briefcase size={16} /> <h5>Projects</h5>
                  </div>
                  <div className="cv-item">
                    <span className="cv-item-name">AI Crop Vision</span>
                    <span className="cv-item-org">Deep Learning Disease Classification</span>
                  </div>
                  <div className="cv-item" style={{ marginTop: '8px' }}>
                    <span className="cv-item-name">Student Course Registration System</span>
                    <span className="cv-item-org">Spring Boot & MySQL Web API</span>
                  </div>
                </div>

                <div className="cv-section">
                  <div className="cv-section-title">
                    <FileText size={16} /> <h5>Core Tech Stack</h5>
                  </div>
                  <div className="cv-skills-preview">
                    <span>Java</span>
                    <span>Spring Boot</span>
                    <span>JDBC</span>
                    <span>MySQL</span>
                    <span>SQL</span>
                    <span>Data Structures</span>
                    <span>React</span>
                    <span>JavaScript</span>
                    <span>Git / GitHub</span>
                    <span>Cloud Computing</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Download Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="resume-download-cta"
          >
            <div className="cta-icon-wrapper">
              <FileText className="cta-icon-main" size={40} />
            </div>
            <h3>Download Complete Resume</h3>
            <p>
              Looking for a detailed printable version of my qualifications, academic coursework, and tech competencies? Download the full PDF document below.
            </p>
            <a
              href="/resume.pdf"
              download="S_Tharun_Kumar_Resume.pdf"
              className="btn btn-primary btn-large-cta"
            >
              <Download size={18} /> Download PDF Resume
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        .resume-section {
          background-color: rgba(255, 255, 255, 0.005);
        }

        .resume-layout {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 40px;
          align-items: center;
        }

        @media (max-width: 900px) {
          .resume-layout {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        /* CV Card Preview */
        .resume-preview-card {
          padding: 30px;
          text-align: left;
          background: rgba(17, 24, 39, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-lg);
          font-family: var(--font-sans);
          box-shadow: var(--shadow-lg);
        }

        :root.light .resume-preview-card {
          background: rgba(255, 255, 255, 0.9);
          border-color: rgba(0, 0, 0, 0.08);
        }

        .cv-header {
          display: flex;
          justify-content: space-between;
          border-bottom: 2px solid var(--color-primary);
          padding-bottom: 16px;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .cv-title-block h4 {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .cv-title-block span {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-primary);
          text-transform: uppercase;
        }

        .cv-contact-block {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        @media (max-width: 600px) {
          .cv-contact-block {
            align-items: flex-start;
          }
        }

        .cv-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        @media (max-width: 600px) {
          .cv-grid {
            grid-template-columns: 1fr;
          }
        }

        .cv-section {
          margin-bottom: 20px;
        }

        .cv-section-title {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--color-primary);
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 6px;
          margin-bottom: 12px;
        }

        .cv-section-title h5 {
          font-size: 0.95rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .cv-item {
          display: flex;
          flex-direction: column;
        }

        .cv-item-date {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 700;
        }

        .cv-item-name {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .cv-item-org {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .cv-item-grade {
          font-size: 0.8rem;
          color: var(--color-secondary);
          font-weight: 600;
          margin-top: 2px;
        }

        .cv-skills-preview {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .cv-skills-preview span {
          font-size: 0.75rem;
          padding: 3px 8px;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          border: 1px solid var(--glass-border);
        }

        :root.light .cv-skills-preview span {
          background: rgba(0, 0, 0, 0.03);
        }

        /* Download CTA */
        .resume-download-cta {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .cta-icon-wrapper {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(99, 102, 241, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .cta-icon-main {
          color: var(--color-primary);
        }

        .resume-download-cta h3 {
          font-size: 1.6rem;
          margin-bottom: 12px;
        }

        .resume-download-cta p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 30px;
          max-width: 400px;
        }

        .btn-large-cta {
          padding: 14px 32px;
          font-size: 1rem;
        }
      `}</style>
    </section>
  );
};

export default Resume;
