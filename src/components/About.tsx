import { ABOUT_DATA } from '../data/portfolioData';
import './about.css';

export default function About() {
  return (
    <section className="section-shell" id="about" aria-label="About">
      <div className="section-header">
        <div>
          <span className="section-kicker">About</span>
          <h2 className="section-heading">{ABOUT_DATA.headline}</h2>
        </div>
        <p className="section-lead">
          Focused on hands-on prototyping, hardware-software integration, and iterative validation.
        </p>
      </div>

      <div className="about-layout">
        <div className="about-prose-card">
          {ABOUT_DATA.paragraphs.map((paragraph, index) => (
            <p key={index} className="about-paragraph">
              {paragraph}
            </p>
          ))}

          <div className="about-note">
            Profile Note: Educational credentials and formal experience are intentionally omitted
            until verified. All project descriptions below reflect documented hardware and
            software exploration.
          </div>
        </div>

        <div className="about-pillars-grid">
          {ABOUT_DATA.pillars.map((pillar) => (
            <article key={pillar.index} className="about-pillar-card">
              <span className="pillar-index">{pillar.index}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-detail">{pillar.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}