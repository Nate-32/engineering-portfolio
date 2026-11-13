import { TECH_STACK_CATEGORIES } from '../data/portfolioData';
import './tech-stack.css';

export default function TechStack() {
  return (
    <section className="section-shell" id="stack" aria-label="Technical Stack">
      <div className="section-header">
        <div>
          <span className="section-kicker">Technical Stack</span>
          <h2 className="section-heading">Tools, Hardware &amp; Software Ecosystem</h2>
        </div>
        <p className="section-lead">
          Technologies actively used across prototyping, embedded integration, wireless telemetry,
          and simulation workflows.
        </p>
      </div>

      <div className="tech-stack-grid">
        {TECH_STACK_CATEGORIES.map((group) => (
          <article key={group.id} className="tech-group-card">
            <h3 className="tech-group-title">{group.category}</h3>
            <p className="tech-group-summary">{group.summary}</p>
            <ul className="tech-item-list">
              {group.items.map((item) => (
                <li key={item} className="tech-item-row">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
