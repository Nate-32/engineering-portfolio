import { ArrowUpRight } from 'lucide-react';
import { PROFILE_CONFIG, assetUrl } from '../data/portfolioData';
import VikrantRovVisual from './VikrantRovVisual';
import './hero.css';

interface HeroProps {
  onExploreProjects: () => void;
  onGetInTouch: () => void;
  onInspectVikrant: () => void;
}

export default function Hero({
  onExploreProjects,
  onGetInTouch,
  onInspectVikrant,
}: HeroProps) {
  return (
    <section className="hero-wrapper" id="home" aria-label="Hero">
      <div className="hero-section">
        <div className="hero-content-col">
          <p className="hero-kicker">
            {PROFILE_CONFIG.roleLabel}
          </p>

          <h1 className="hero-headline-media">
            <img
              src={assetUrl('assets/aistudio/image_552f533c.png')}
              alt="Engineering Beyond Boundaries."
              className="hero-headline-img"
              width={2172}
              height={724}
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </h1>

          <p className="hero-subtext">
            Designing and integrating underwater robotics, UAV simulation workflows,
            long-range MAVLink telemetry bridges, and custom embedded avionics—from CAD
            mechanical packaging to firmware and perception software.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-hero-primary"
              onClick={onExploreProjects}
            >
              <span>Explore Projects</span>
              <ArrowUpRight size={16} />
            </button>

            <button
              type="button"
              className="btn-hero-secondary"
              onClick={onGetInTouch}
            >
              <span>Get in Touch</span>
            </button>
          </div>

          <dl className="hero-hud-strip" aria-label="Verified System Focus">
            <div className="hud-item">
              <dt className="hud-label">Primary Platform</dt>
              <dd className="hud-value">VIKRANT ROV Concept</dd>
            </div>
            <div className="hud-item">
              <dt className="hud-label">Embedded Focus</dt>
              <dd className="hud-value">STM32H743 &amp; ESP32</dd>
            </div>
            <div className="hud-item">
              <dt className="hud-label">Autonomy &amp; Comms</dt>
              <dd className="hud-value">ROS 2 · MAVLink · LoRa</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual-col">
          <VikrantRovVisual onInspectProject={onInspectVikrant} />
        </div>
      </div>
    </section>
  );
}
