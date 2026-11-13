import { useState } from 'react';
import { Box, Layers, Cpu, Maximize2 } from 'lucide-react';
import { assetUrl } from '../data/portfolioData';
import './vikrant-rov.css';

type TerminalView = 'assembled' | 'exploded' | 'architecture';

interface VikrantRovVisualProps {
  onInspectProject?: () => void;
}

export default function VikrantRovVisual({ onInspectProject }: VikrantRovVisualProps) {
  const [activeView, setActiveView] = useState<TerminalView>('assembled');

  return (
    <div className="terminal-window" aria-label="VIKRANT ROV CAD Engineering Terminal">
      <div className="terminal-header">
        <div className="terminal-title-group">
          <span className="terminal-title">VIKRANT — Underwater ROV</span>
          <span className="terminal-meta">Concept &amp; CAD Assembly</span>
        </div>

        {onInspectProject && (
          <button
            type="button"
            className="terminal-inspect-btn"
            onClick={onInspectProject}
            aria-label="Inspect full VIKRANT ROV specifications"
          >
            <Maximize2 size={13} />
            <span>View Specs</span>
          </button>
        )}
      </div>

      <div className="terminal-controls-row" role="tablist" aria-label="VIKRANT CAD Views">
        <button
          type="button"
          role="tab"
          aria-selected={activeView === 'assembled'}
          className={`terminal-tab-btn ${activeView === 'assembled' ? 'active' : ''}`}
          onClick={() => setActiveView('assembled')}
        >
          <Box size={14} />
          <span>Assembled CAD</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeView === 'exploded'}
          className={`terminal-tab-btn ${activeView === 'exploded' ? 'active' : ''}`}
          onClick={() => setActiveView('exploded')}
        >
          <Layers size={14} />
          <span>Exploded View</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeView === 'architecture'}
          className={`terminal-tab-btn ${activeView === 'architecture' ? 'active' : ''}`}
          onClick={() => setActiveView('architecture')}
        >
          <Cpu size={14} />
          <span>Hardware Stack</span>
        </button>
      </div>

      <div className="terminal-body">
        <div className="terminal-stage">
          <div className="stage-grid-overlay" aria-hidden="true" />

          {activeView === 'assembled' && (
            <div className="cad-render-wrapper">
              <img
                src={assetUrl('images/rov-cad-assembled@2x.png')}
                alt="VIKRANT Underwater ROV assembled CAD render"
                className="cad-render-img"
                referrerPolicy="no-referrer"
              />
              <div className="stage-caption">
                Assembled CAD: Thruster mounts, frame, and acrylic pressure hull
              </div>
            </div>
          )}

          {activeView === 'exploded' && (
            <div className="cad-render-wrapper">
              <img
                src={assetUrl('images/rov-cad-exploded@2x.png')}
                alt="VIKRANT Underwater ROV exploded CAD view"
                className="cad-render-img"
                referrerPolicy="no-referrer"
              />
              <div className="stage-caption">
                Exploded CAD asset: Hull, endcap rings, and propulsion subassemblies
              </div>
            </div>
          )}

          {activeView === 'architecture' && (
            <div className="tab-info-panel">
              <div className="info-row">
                <span className="info-label">Companion Compute</span>
                <span className="info-val">Raspberry Pi 5 (Camera CV / ROS 2)</span>
              </div>
              <div className="info-row">
                <span className="info-label">Flight Controller</span>
                <span className="info-val">Pixhawk 2.4.8 (MAVLink)</span>
              </div>
              <div className="info-row">
                <span className="info-label">Sensing Concept</span>
                <span className="info-val">Camera Object Detection &amp; Magnetometer</span>
              </div>
              <div className="info-row">
                <span className="info-label">Pressure Housing</span>
                <span className="info-val">Acrylic Hull, Endcaps &amp; O-Rings</span>
              </div>
              <div className="info-row">
                <span className="info-label">Validation Stage</span>
                <span className="info-val">CAD &amp; Architecture Prototyping</span>
              </div>
            </div>
          )}
        </div>

        <aside className="terminal-blueprints" aria-label="CAD Orthographic Projections">
          <div className="blueprint-slot">
            <img
              src={assetUrl('images/blueprint-top.png')}
              alt="Top orthographic CAD blueprint of VIKRANT ROV"
              className="blueprint-img"
              referrerPolicy="no-referrer"
            />
            <span className="blueprint-label">Top</span>
          </div>
          <div className="blueprint-slot">
            <img
              src={assetUrl('images/blueprint-side.png')}
              alt="Side orthographic CAD blueprint of VIKRANT ROV"
              className="blueprint-img"
              referrerPolicy="no-referrer"
            />
            <span className="blueprint-label">Side</span>
          </div>
          <div className="blueprint-slot">
            <img
              src={assetUrl('images/blueprint-front.png')}
              alt="Front orthographic CAD blueprint of VIKRANT ROV"
              className="blueprint-img"
              referrerPolicy="no-referrer"
            />
            <span className="blueprint-label">Front</span>
          </div>
        </aside>
      </div>

      <div className="terminal-footer-hud">
        <span>Pixhawk 2.4.8</span>
        <span aria-hidden="true">·</span>
        <span>Raspberry Pi 5</span>
        <span aria-hidden="true">·</span>
        <span>ROS 2 &amp; MAVLink Exploration</span>
      </div>
    </div>
  );
}
