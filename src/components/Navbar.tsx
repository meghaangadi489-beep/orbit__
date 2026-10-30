import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import './Navbar.css';

interface NavbarProps {
  onDownloadResume: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onDownloadResume }) => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['about', 'skills', 'projects', 'credentials', 'contact'];
      const scrollPos = window.scrollY + 180;

      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-shell">
      <div className="cockpit-container navbar-inner">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a href="#top" className="navbar-brand" onClick={() => setActiveSection('')}>
          {PROFILE_INFO.name}
        </a>

        {/* Zone 2: 5 Single-line Text Navigation Links */}
        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleNavClick(item.href)}
              className={`navbar-link ${activeSection === item.href ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="navbar-actions">
          <button
            type="button"
            onClick={onDownloadResume}
            className="btn-cyber-primary navbar-desktop-cta"
          >
            <Download size={15} aria-hidden="true" />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            className="navbar-mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="navbar-mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleNavClick(item.href)}
              className={`navbar-mobile-link ${activeSection === item.href ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onDownloadResume();
            }}
            className="btn-cyber-primary"
          >
            <Download size={15} aria-hidden="true" />
            <span>Download Resume</span>
          </button>
        </div>
      )}
    </header>
  );
};
