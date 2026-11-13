import { ArrowUpRight } from 'lucide-react';
import VikrantRovVisual from './VikrantRovVisual';
import './hero.css';

interface HeroProps {
  onExploreProjects?: () => void;
  onAboutMe?: () => void;
}

export default function Hero({ onExploreProjects, onAboutMe }: HeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section" id="home" aria-label="Engineering Portfolio Hero">
      {/* Left Column: Vice City Editorial Typography & CTAs */}
      <div className="hero-content-col">
        {/* Eyebrow Label */}
        <div className="hero-eyebrow">
          <span className="neon-pink-slashes">//</span>
          <span>Engineering Portfolio</span>
        </div>

        {/* Oversized Editorial Typography */}
        <h1 className="hero-headline">
          <span className="headline-white">Engineering</span>
          <span className="headline-pink-script">Beyond</span>
          <span className="headline-white">
            Convention<span className="pink-dot">.</span>
          </span>
        </h1>

        {/* Supporting Narrative */}
        <p className="hero-subtext">
          Exploring the intersection of robotics, autonomous systems, embedded
          engineering and intelligent machines.
        </p>

        {/* Glowing Action CTAs */}
        <div className="hero-actions">
          <a
            href="#projects"
            className="btn-neon-pink"
            onClick={(e) => {
              e.preventDefault();
              if (onExploreProjects) onExploreProjects();
              else scrollTo('projects');
            }}
          >
            <span>Explore Projects</span>
            <ArrowUpRight size={16} />
          </a>

          <a
            href="#about"
            className="btn-glass-neon"
            onClick={(e) => {
              e.preventDefault();
              if (onAboutMe) onAboutMe();
              else scrollTo('about');
            }}
          >
            <span>About Me</span>
          </a>
        </div>
      </div>

      {/* Right Column: Interactive VIKRANT ROV CAD Terminal Dashboard */}
      <div className="hero-visual-col">
        <VikrantRovVisual />
      </div>
    </section>
  );
}
