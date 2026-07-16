import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Change navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section based on scroll position
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 150;

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(navLinks[i].href.substring(1));
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className={`navbar-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo" onClick={(e) => handleNavLinkClick(e, '#home')}>
          <span className="logo-symbol">&lt;</span>
          Tharun
          <span className="logo-accent">.dev</span>
          <span className="logo-symbol">/&gt;</span>
        </a>

        {/* Desktop Links */}
        <div className="navbar-desktop-menu">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
              onClick={(e) => handleNavLinkClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Controls */}
        <div className="navbar-controls">
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label="Toggle dark/light mode"
          >
            {theme === 'dark' ? (
              <Sun size={20} className="theme-icon sun" />
            ) : (
              <Moon size={20} className="theme-icon moon" />
            )}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="mobile-menu-toggle"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="navbar-mobile-menu glass-panel"
          >
            <div className="mobile-links-container">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`mobile-nav-link ${
                    activeSection === link.href.substring(1) ? 'active' : ''
                  }`}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .navbar-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: background-color var(--transition-normal), backdrop-filter var(--transition-normal), border-color var(--transition-normal), padding var(--transition-normal);
          padding: 20px 0;
          border-bottom: 1px solid transparent;
        }

        .navbar-wrapper.scrolled {
          background-color: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-color: var(--glass-border);
          padding: 14px 0;
          box-shadow: var(--shadow-sm);
        }

        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-logo {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.5rem;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 2px;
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

        .navbar-desktop-menu {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        @media (max-width: 900px) {
          .navbar-desktop-menu {
            display: none;
          }
        }

        .nav-link {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-secondary);
          position: relative;
          padding: 6px 0;
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--gradient-accent);
          transition: width var(--transition-fast);
          border-radius: var(--radius-full);
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        .nav-link.active {
          color: var(--color-primary);
          font-weight: 600;
        }

        .navbar-controls {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .theme-toggle-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          transition: transform var(--transition-fast), border-color var(--transition-fast), background var(--transition-fast);
        }

        .theme-toggle-btn:hover {
          border-color: var(--color-primary);
          background: rgba(99, 102, 241, 0.08);
          transform: scale(1.05);
        }

        .theme-icon {
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .theme-icon.sun {
          color: #eab308;
          transform: rotate(360deg);
        }

        .theme-icon.moon {
          color: #38bdf8;
          transform: rotate(0);
        }

        .mobile-menu-toggle {
          display: none;
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          align-items: center;
          justify-content: center;
          cursor: pointer;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
        }

        @media (max-width: 900px) {
          .mobile-menu-toggle {
            display: flex;
          }
        }

        .navbar-mobile-menu {
          position: absolute;
          top: 100%;
          left: 5%;
          width: 90%;
          border-radius: var(--radius-md);
          margin-top: 10px;
          padding: 15px;
          box-shadow: var(--shadow-lg);
          overflow: hidden;
          z-index: 999;
          border: 1px solid var(--glass-border);
        }

        .mobile-links-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .mobile-nav-link {
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          font-weight: 500;
          color: var(--text-secondary);
          transition: background-color var(--transition-fast), color var(--transition-fast);
        }

        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          background-color: rgba(99, 102, 241, 0.1);
          color: var(--color-primary);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
