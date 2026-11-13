import { ArrowRight } from 'lucide-react';
import './selected-work.css';

interface ProjectItem {
  id: string;
  title: string;
  category?: string;
  imageSrc: string;
}

const projects: ProjectItem[] = [
  {
    id: 'vikrant',
    title: 'VIKRANT',
    category: 'Underwater ROV',
    imageSrc: '/assets/projects/vikrant-visual@2x.jpg',
  },
  {
    id: 'uav',
    title: 'Autonomous UAV Development',
    category: 'Aerial Robotics',
    imageSrc: '/assets/projects/uav-visual@2x.jpg',
  },
  {
    id: 'lora',
    title: 'MAVLink over LoRa',
    category: 'Telemetry & RF',
    imageSrc: '/assets/projects/lora-visual@2x.jpg',
  },
  {
    id: 'fc',
    title: 'Flight Controller Development',
    category: 'Embedded Hardware',
    imageSrc: '/assets/projects/fc-visual@2x.jpg',
  },
];

interface SelectedWorkProps {
  onSelectProject?: (projectId: string) => void;
}

export default function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  return (
    <section className="selected-work-section" id="projects" aria-label="Selected Work">
      {/* Section Header */}
      <div className="section-header-bar">
        <div className="section-title-wrap">
          <span className="accent-slash">/</span>
          <h2 className="section-title">Selected Work</h2>
        </div>
        <span className="section-meta-tag">Featured Projects</span>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {projects.map((project) => (
          <div
            key={project.id}
            className="project-card"
            tabIndex={0}
            role="button"
            onClick={() => onSelectProject?.(project.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject?.(project.id);
              }
            }}
          >
            {/* Visual Photography Layer */}
            <img
              src={project.imageSrc}
              alt={project.title}
              className="project-visual-layer"
              loading="lazy"
            />

            {/* Gradient Scrim */}
            <div className="project-gradient-scrim" />

            {/* Technical Corner Brackets */}
            <div className="card-bracket bracket-tl" aria-hidden="true" />
            <div className="card-bracket bracket-tr" aria-hidden="true" />

            {/* Content Overlay */}
            <div className="project-content-overlay">
              <div className="project-titles">
                <span className="project-title">{project.title}</span>
                {project.category && (
                  <span className="project-category">{project.category}</span>
                )}
              </div>

              <div className="project-arrow-btn" aria-label={`View ${project.title}`}>
                <ArrowRight size={15} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
