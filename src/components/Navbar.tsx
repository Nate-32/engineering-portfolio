import { useState } from 'react';
import { Menu, Play, X } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';
import './navbar.css';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onReplayIntro?: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'domains', label: 'Domains' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeSection,
  onNavigate,
  onReplayIntro,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const handleReplay = () => {
    setMobileOpen(false);
    if (onReplayIntro) {
      onReplayIntro();
    }
  };

  return (
    <header className="navbar-wrapper">
      <div className="navbar-shell">
        <a
          href="#home"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          {PROFILE_CONFIG.brandMark}
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-cta-zone">
          {onReplayIntro && (
            <button
              type="button"
              className="nav-intro-btn"
              onClick={handleReplay}
              title="Play cinematic intro"
              aria-label="Play cinematic intro"
            >
              <Play size={13} fill="currentColor" />
              <span>Intro</span>
            </button>
          )}

          <button
            type="button"
            className="nav-primary-cta"
            onClick={() => handleNavClick('contact')}
          >
            Get in Touch
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          {onReplayIntro && (
            <button
              type="button"
              className="mobile-nav-link mobile-intro-link"
              onClick={handleReplay}
            >
              <Play size={13} fill="currentColor" />
              <span>Play Intro</span>
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
