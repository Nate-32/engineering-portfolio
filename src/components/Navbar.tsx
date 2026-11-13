import { useState } from 'react';
import { Sun, Menu, X } from 'lucide-react';
import './navbar.css';

interface NavbarProps {
  activeSection?: string;
  onNavigate?: (sectionId: string) => void;
}

export default function Navbar({ activeSection = 'home', onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="navbar-wrapper">
      {/* Brand Monogram */}
      <a
        href="#home"
        className="nav-brand"
        onClick={(e) => {
          e.preventDefault();
          handleNavClick('home');
        }}
      >
        <span className="brand-monogram">NP</span>
        <div className="brand-meta">
          <span className="brand-name">Nisarg Patel</span>
          <span className="brand-subtitle">Engineering Portfolio</span>
        </div>
      </a>

      {/* Floating Glass Navigation Pill (Desktop) */}
      <nav className="nav-pill" aria-label="Main Navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => handleNavClick(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Right Actions & Status Badge */}
      <div className="nav-actions">
        <div className="system-status-badge">
          <span>&gt; SYSTEM ONLINE</span>
          <span className="status-dot-pulse" />
        </div>

        <button
          type="button"
          className="glass-circle-btn"
          title="Toggle display theme"
          aria-label="Toggle display theme"
        >
          <Sun size={17} />
        </button>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Glass Drawer */}
      <div className={`mobile-nav-drawer ${mobileOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => handleNavClick(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}
