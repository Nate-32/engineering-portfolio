import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Maximize2, X } from 'lucide-react';
import {
  ENGINEERING_PROJECTS,
  type DomainId,
  type EngineeringProject,
  type ProjectCadAsset,
} from '../data/portfolioData';
import { ProjectDiagram } from './ProjectDiagrams';
import './projects-section.css';

interface ProjectsSectionProps {
  selectedProjectId: string;
  activeDomainFilter: DomainId | 'all';
  onSelectProject: (projectId: string) => void;
  onChangeDomainFilter: (domain: DomainId | 'all') => void;
}

const FILTER_OPTIONS: { id: DomainId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'underwater', label: 'Underwater' },
  { id: 'embedded', label: 'Embedded & RF' },
  { id: 'simulation', label: 'UAV & Sim' },
];

export default function ProjectsSection({
  selectedProjectId,
  activeDomainFilter,
  onSelectProject,
  onChangeDomainFilter,
}: ProjectsSectionProps) {
  const [activeMediaId, setActiveMediaId] = useState<string>('assembled');
  const [lightboxAsset, setLightboxAsset] = useState<ProjectCadAsset | null>(null);
  const [showAllDetails, setShowAllDetails] = useState<boolean>(true);

  const visibleProjects =
    activeDomainFilter === 'all'
      ? ENGINEERING_PROJECTS
      : ENGINEERING_PROJECTS.filter((p) => {
          if (activeDomainFilter === 'robotics' || activeDomainFilter === 'vision') {
            return p.id === 'vikrant';
          }
          if (activeDomainFilter === 'uav') {
            return p.id === 'uav-sim';
          }
          return p.domainId === activeDomainFilter;
        });

  const activeProject: EngineeringProject =
    visibleProjects.find((p) => p.id === selectedProjectId) ??
    visibleProjects[0] ??
    ENGINEERING_PROJECTS[0];

  const activeMedia =
    activeProject.mediaGallery.find((m) => m.id === activeMediaId) ??
    activeProject.mediaGallery[0] ??
    null;

  useEffect(() => {
    if (activeProject.mediaGallery.length > 0) {
      setActiveMediaId(activeProject.mediaGallery[0].id);
    }
  }, [activeProject.id]);

  useEffect(() => {
    if (!lightboxAsset) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxAsset(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxAsset]);

  return (
    <section className="section-shell" id="projects" aria-label="Featured Projects">
      <div className="section-header">
        <div>
          <span className="section-kicker">Projects</span>
          <h2 className="section-heading">Featured Engineering Work</h2>
        </div>

        <div className="project-filter-bar" role="group" aria-label="Filter projects by focus area">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`filter-tab-btn ${activeDomainFilter === option.id ? 'active' : ''}`}
              onClick={() => onChangeDomainFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Project Selector Cards Grid */}
      <div className="projects-cards-grid">
        {visibleProjects.map((project) => {
          const isSelected = project.id === activeProject.id;
          return (
            <button
              key={project.id}
              type="button"
              className={`project-summary-card ${isSelected ? 'selected' : ''}`}
              onClick={() => {
                onSelectProject(project.id);
                setShowAllDetails(true);
              }}
              aria-pressed={isSelected}
            >
              <div className="summary-card-meta">
                <span className="summary-index">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.domainLabel}</span>
              </div>

              <h3 className="summary-card-title">{project.title}</h3>
              <p className="summary-card-subtitle">{project.subtitle}</p>

              <div className="summary-card-footer">
                <span className="summary-status-text">{project.statusLabel}</span>
                <span className="summary-select-hint">
                  {isSelected ? 'Selected' : 'Inspect'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Specification & CAD Workbench */}
      <article className="project-detail-panel" aria-label={`${activeProject.title} technical details`}>
        <div className="detail-panel-header">
          <div>
            <div className="detail-meta-line">
              <span>Project {activeProject.index}</span>
              <span aria-hidden="true">·</span>
              <span>{activeProject.domainLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeProject.statusLabel}</span>
            </div>
            <h3 className="detail-title">{activeProject.title}</h3>
            <p className="detail-subtitle">{activeProject.subtitle}</p>
          </div>

          <button
            type="button"
            className="detail-collapse-btn"
            onClick={() => setShowAllDetails((prev) => !prev)}
            aria-expanded={showAllDetails}
          >
            <span>{showAllDetails ? 'Collapse Specs' : 'Expand Specs'}</span>
            {showAllDetails ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Media Viewer (CAD switcher when project has CAD assets) */}
        {activeProject.mediaGallery.length > 0 && activeMedia && (
          <div className="cad-viewer-block">
            <div className="cad-viewer-toolbar">
              <div className="cad-switcher-tabs" role="tablist" aria-label="CAD and Project Views">
                {activeProject.mediaGallery.map((asset) => (
                  <button
                    key={asset.id}
                    type="button"
                    role="tab"
                    aria-selected={activeMedia.id === asset.id}
                    className={`cad-switch-btn ${activeMedia.id === asset.id ? 'active' : ''}`}
                    onClick={() => setActiveMediaId(asset.id)}
                  >
                    {asset.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="cad-expand-btn"
                onClick={() => setLightboxAsset(activeMedia)}
                aria-label={`Open ${activeMedia.label} fullscreen`}
              >
                <Maximize2 size={14} />
                <span>Fullscreen</span>
              </button>
            </div>

            <div className="cad-viewer-stage">
              <img
                src={activeMedia.src}
                alt={activeMedia.alt}
                className="cad-viewer-image"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="cad-viewer-caption">{activeMedia.caption}</p>
          </div>
        )}

        {/* System Architecture SVG Diagram */}
        <ProjectDiagram type={activeProject.diagramType} />

        {showAllDetails && (
          <div className="detail-specs-body">
            <div className="specs-two-col">
              <div className="spec-block">
                <h4 className="spec-heading">Project Overview</h4>
                <p className="spec-copy">{activeProject.overview}</p>
              </div>

              <div className="spec-block">
                <h4 className="spec-heading">Objective</h4>
                <p className="spec-copy">{activeProject.objective}</p>
              </div>
            </div>

            <div className="spec-block">
              <h4 className="spec-heading">System Architecture</h4>
              <p className="spec-copy">{activeProject.architectureSummary}</p>
            </div>

            <div className="specs-two-col">
              <div className="spec-block">
                <h4 className="spec-heading">Hardware Stack</h4>
                <ul className="spec-list">
                  {activeProject.hardwareStack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="spec-block">
                <h4 className="spec-heading">Software &amp; Protocols</h4>
                <ul className="spec-list">
                  {activeProject.softwareStack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="spec-block">
              <h4 className="spec-heading">My Contributions</h4>
              <ul className="spec-list">
                {activeProject.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="spec-block">
              <h4 className="spec-heading">Development Status</h4>
              <div className="status-columns">
                <div className="status-group">
                  <span className="status-group-label completed">Completed Work</span>
                  <ul className="spec-list">
                    {activeProject.statusBreakdown.completed.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="status-group">
                  <span className="status-group-label ongoing">Ongoing Development</span>
                  <ul className="spec-list">
                    {activeProject.statusBreakdown.ongoing.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="status-group">
                  <span className="status-group-label proposed">Proposed Features</span>
                  <ul className="spec-list">
                    {activeProject.statusBreakdown.proposed.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {activeProject.integrityNote && (
              <p className="spec-integrity-note">{activeProject.integrityNote}</p>
            )}
          </div>
        )}
      </article>

      {/* Fullscreen Lightbox for CAD Inspection */}
      {lightboxAsset && (
        <div
          className="cad-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxAsset.label}
          onClick={() => setLightboxAsset(null)}
        >
          <div className="cad-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cad-lightbox-top">
              <span className="cad-lightbox-title">
                {activeProject.title} — {lightboxAsset.label}
              </span>
              <button
                type="button"
                className="cad-lightbox-close"
                onClick={() => setLightboxAsset(null)}
                aria-label="Close CAD viewer"
              >
                <X size={18} />
              </button>
            </div>

            <img
              src={lightboxAsset.src}
              alt={lightboxAsset.alt}
              className="cad-lightbox-img"
              referrerPolicy="no-referrer"
            />
            <p className="cad-lightbox-caption">{lightboxAsset.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
