import { ArrowUp, Play } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';
import './footer.css';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onReplayIntro?: () => void;
}

export default function Footer({ onNavigate, onReplayIntro }: FooterProps) {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="footer-inner">
        <div className="footer-top-row">
          <div className="footer-brand-col">
            <span className="footer-brand-title">{PROFILE_CONFIG.brandMark}</span>
            <p className="footer-desc">
              Engineering beyond boundaries — robotics, underwater platforms, UAV simulation, and
              embedded hardware integration.
            </p>
          </div>

          <nav className="footer-nav-links" aria-label="Footer Navigation">
            <button type="button" className="footer-link" onClick={() => onNavigate('home')}>
              Home
            </button>
            <button type="button" className="footer-link" onClick={() => onNavigate('about')}>
              About
            </button>
            <button type="button" className="footer-link" onClick={() => onNavigate('domains')}>
              Domains
            </button>
            <button type="button" className="footer-link" onClick={() => onNavigate('projects')}>
              Projects
            </button>
            <button type="button" className="footer-link" onClick={() => onNavigate('contact')}>
              Contact
            </button>
          </nav>

          <div className="footer-action-group">
            {onReplayIntro && (
              <button
                type="button"
                className="footer-top-btn"
                onClick={onReplayIntro}
                aria-label="Replay intro sequence"
              >
                <Play size={13} />
                <span>Replay Intro</span>
              </button>
            )}
            <button
              type="button"
              className="footer-top-btn"
              onClick={handleBackToTop}
              aria-label="Back to top"
            >
              <ArrowUp size={15} />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>&copy; {new Date().getFullYear()} {PROFILE_CONFIG.name}</span>
          <a
            href={PROFILE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-github-link"
          >
            GitHub ({PROFILE_CONFIG.githubHandle})
          </a>
        </div>
      </div>
    </footer>
  );
}
