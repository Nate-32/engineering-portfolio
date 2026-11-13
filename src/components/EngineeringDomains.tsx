import { ArrowUpRight } from 'lucide-react';
import { ENGINEERING_DOMAINS, type DomainId } from '../data/portfolioData';
import { DomainDiagram } from './DomainDiagrams';
import './engineering-domains.css';

interface EngineeringDomainsProps {
  onSelectDomain: (domainId: DomainId, linkedProjectId: string) => void;
}

export default function EngineeringDomains({ onSelectDomain }: EngineeringDomainsProps) {
  return (
    <section className="section-shell" id="domains" aria-label="Engineering Domains">
      <div className="section-header">
        <div>
          <span className="section-kicker">Domains</span>
          <h2 className="section-heading">Engineering Focus Areas</h2>
        </div>
        <p className="section-lead">
          Six core disciplines across autonomous platforms, embedded avionics, and simulation.
          Select any domain to jump to related project work.
        </p>
      </div>

      <div className="neon-domains-grid">
        {ENGINEERING_DOMAINS.map((domain) => (
          <button
            key={domain.id}
            type="button"
            className="neon-domain-card"
            onClick={() => onSelectDomain(domain.id, domain.linkedProjectId)}
          >
            <div className="domain-card-top">
              <span className="domain-index-text">{domain.index}</span>
              <ArrowUpRight size={16} className="domain-action-arrow" aria-hidden="true" />
            </div>

            <div className="domain-visual-box">
              <DomainDiagram id={domain.id} />
            </div>

            <div className="domain-card-copy">
              <h3 className="domain-title-text">{domain.title}</h3>
              <p className="domain-subtitle-text">{domain.subtitle}</p>
              <div className="domain-focus-line">
                {domain.focusAreas.join(' · ')}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}