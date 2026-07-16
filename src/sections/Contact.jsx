import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) newErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error message when user starts typing again
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate sending message to backend API (1.5s delay)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Hide success notification after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <SectionHeader
          badge="Get In Touch"
          title="Contact Me"
          subtitle="Feel free to reach out for internship opportunities, project collaborations, or developer networking."
        />

        <div className="contact-grid">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="contact-info-col"
          >
            <div className="info-item-card glass-panel">
              <Mail className="info-icon" size={24} />
              <div className="info-text">
                <h4>Email Me</h4>
                <a href="mailto:stharun.dev@email.com" className="info-link">
                  stharun.dev@email.com
                </a>
              </div>
            </div>

            <div className="info-item-card glass-panel">
              <Phone className="info-icon" size={24} />
              <div className="info-text">
                <h4>Phone Call</h4>
                <span className="info-val">+91 XXXXX XXXXX (Available on Request)</span>
              </div>
            </div>

            <div className="info-item-card glass-panel">
              <MapPin className="info-icon" size={24} />
              <div className="info-text">
                <h4>Location</h4>
                <span className="info-val">Andhra Pradesh, India</span>
              </div>
            </div>

            <div className="social-connect-card glass-panel">
              <h4>Social Profiles</h4>
              <div className="social-links-row">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-social-btn" aria-label="GitHub">
                  <Github size={20} /> GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-social-btn" aria-label="LinkedIn">
                  <Linkedin size={20} /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="contact-form-col glass-card"
          >
            <h3 className="form-title">Send a Message</h3>
            
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid-2" style={{ gap: '15px', marginBottom: '0' }}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="John Doe"
                    disabled={isSubmitting}
                  />
                  {errors.name && <span className="error-message"><AlertCircle size={12} /> {errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="john@example.com"
                    disabled={isSubmitting}
                  />
                  {errors.email && <span className="error-message"><AlertCircle size={12} /> {errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`form-input ${errors.subject ? 'input-error' : ''}`}
                  placeholder="Internship Inquiry"
                  disabled={isSubmitting}
                />
                {errors.subject && <span className="error-message"><AlertCircle size={12} /> {errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`form-input ${errors.message ? 'input-error' : ''}`}
                  placeholder="Hi Tharun, I would like to discuss..."
                  disabled={isSubmitting}
                />
                {errors.message && <span className="error-message"><AlertCircle size={12} /> {errors.message}</span>}
              </div>

              <button
                type="submit"
                className="btn btn-primary submit-form-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="spinner-loader">Sending...</span>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
            </form>

            <AnimatePresence>
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="success-alert glass-panel"
                >
                  <CheckCircle size={20} className="success-alert-icon" />
                  <div>
                    <h5>Message Sent Successfully!</h5>
                    <p>Thank you for reaching out. I'll get back to you shortly.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: rgba(255, 255, 255, 0.01);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 40px;
          align-items: stretch;
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Info column */
        .contact-info-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .info-item-card {
          display: flex;
          gap: 20px;
          padding: 24px;
          border-radius: var(--radius-md);
          align-items: center;
          text-align: left;
        }

        .info-icon {
          color: var(--color-primary);
          background: rgba(99, 102, 241, 0.08);
          padding: 12px;
          border-radius: var(--radius-sm);
          flex-shrink: 0;
          box-sizing: content-box;
        }

        :root.light .info-icon {
          background: rgba(79, 70, 229, 0.06);
        }

        .info-text h4 {
          font-size: 1.1rem;
          margin-bottom: 4px;
          color: var(--text-primary);
        }

        .info-link {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .info-link:hover {
          color: var(--color-primary);
        }

        .info-val {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .social-connect-card {
          padding: 24px;
          border-radius: var(--radius-md);
          text-align: left;
        }

        .social-connect-card h4 {
          font-size: 1.1rem;
          margin-bottom: 16px;
        }

        .social-links-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .contact-social-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 16px;
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.02);
          transition: all var(--transition-fast);
          min-width: 120px;
        }

        .contact-social-btn:hover {
          color: var(--color-primary);
          border-color: var(--color-primary);
          background: rgba(99, 102, 241, 0.05);
          transform: translateY(-2px);
        }

        /* Form column */
        .contact-form-col {
          padding: 30px;
          height: 100%;
        }

        .form-title {
          font-size: 1.4rem;
          margin-bottom: 24px;
          color: var(--text-primary);
          text-align: left;
        }

        .input-error {
          border-color: #ef4444 !important;
        }

        .error-message {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #ef4444;
          font-size: 0.75rem;
          font-weight: 500;
          margin-top: 6px;
          animation: slide-down 0.2s ease forwards;
        }

        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .submit-form-btn {
          width: 100%;
          padding: 14px;
          margin-top: 10px;
        }

        .spinner-loader {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .success-alert {
          margin-top: 20px;
          padding: 16px;
          border-color: rgba(34, 197, 94, 0.3) !important;
          background: rgba(34, 197, 94, 0.05) !important;
          display: flex;
          gap: 14px;
          align-items: flex-start;
          text-align: left;
        }

        .success-alert-icon {
          color: #22c55e;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .success-alert h5 {
          color: var(--text-primary);
          font-size: 1rem;
          margin-bottom: 4px;
        }

        .success-alert p {
          color: var(--text-secondary);
          font-size: 0.85rem;
          line-height: 1.4;
        }
      `}</style>
    </section>
  );
};

export default Contact;
