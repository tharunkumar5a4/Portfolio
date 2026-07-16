import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="footer-wrapper">
      <div className="container footer-container">
        <div className="footer-brand">
          <span className="footer-logo">
            <span className="logo-symbol">&lt;</span>
            Tharun
            <span className="logo-accent">.dev</span>
            <span className="logo-symbol">/&gt;</span>
          </span>
          <p className="footer-tagline">
            Building robust Java applications & interactive web solutions.
          </p>
        </div>

        <div className="footer-socials">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:stharun.dev@email.com"
            className="footer-social-link"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        <div className="footer-copyright">
          <p>&copy; {currentYear} S Tharun Kumar. All rights reserved.</p>
          <p className="footer-attrib">
            Designed & Built with <span className="react-heart">♥</span> and React
          </p>
        </div>
      </div>

      <style>{`
        .footer-wrapper {
          border-top: 1px solid var(--glass-border);
          padding: 50px 0 40px 0;
          background: rgba(6, 9, 19, 0.4);
          position: relative;
          z-index: 1;
        }

        :root.light .footer-wrapper {
          background: rgba(241, 245, 249, 0.4);
        }

        .footer-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
          text-align: center;
        }

        .footer-logo {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.3rem;
          color: var(--text-primary);
          display: inline-flex;
          align-items: center;
          gap: 2px;
          margin-bottom: 8px;
        }

        .logo-symbol {
          color: var(--color-primary);
          font-family: monospace;
          font-weight: 500;
        }

        .logo-accent {
          background: var(--gradient-text);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-tagline {
          font-size: 0.9rem;
          color: var(--text-secondary);
          max-width: 320px;
          margin: 0 auto;
        }

        .footer-socials {
          display: flex;
          gap: 12px;
        }

        .footer-social-link {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .footer-social-link:hover {
          color: var(--color-primary);
          border-color: var(--color-primary);
          transform: translateY(-2px);
          box-shadow: 0 4px 10px rgba(99, 102, 241, 0.15);
        }

        .footer-copyright {
          border-top: 1px solid var(--glass-border);
          width: 100%;
          padding-top: 24px;
          font-size: 0.8rem;
          color: var(--text-muted);
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        @media (max-width: 600px) {
          .footer-copyright {
            flex-direction: column;
            align-items: center;
          }
        }

        .react-heart {
          color: #ef4444;
          display: inline-block;
          animation: beat 1.2s infinite alternate;
        }

        @keyframes beat {
          to { transform: scale(1.1); }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
