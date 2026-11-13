import { useState } from 'react';
import { Box, Layers, Cpu, Radio, Gamepad2 } from 'lucide-react';
import './vikrant-rov.css';

type DashboardTab = 'overview' | 'assembly' | 'systems' | 'sensors' | 'control';

export default function VikrantRovVisual() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');

  return (
    <div className="terminal-window" aria-label="VIKRANT Underwater ROV CAD Dashboard">
      {/* Window Title Bar */}
      <div className="terminal-header">
        <div className="terminal-title-group">
          <span className="terminal-slashes">///</span>
          <span>VIKRANT</span>
          <span className="terminal-slashes">//</span>
          <span className="terminal-sub-tag">UNDERWATER ROV</span>
        </div>

        <div className="terminal-window-controls" aria-hidden="true">
          <span className="ctrl-btn">_</span>
          <span className="ctrl-btn">□</span>
          <span className="ctrl-btn ctrl-close">✕</span>
        </div>
      </div>

      {/* Terminal Grid Body */}
      <div className="terminal-body">
        {/* Left Sub-nav Sidebar */}
        <nav className="terminal-sidebar" aria-label="ROV CAD Views">
          <button
            type="button"
            className={`terminal-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <Box size={14} />
            <span>OVERVIEW</span>
          </button>

          <button
            type="button"
            className={`terminal-tab-btn ${activeTab === 'assembly' ? 'active' : ''}`}
            onClick={() => setActiveTab('assembly')}
          >
            <Layers size={14} />
            <span>ASSEMBLY</span>
          </button>

          <button
            type="button"
            className={`terminal-tab-btn ${activeTab === 'systems' ? 'active' : ''}`}
            onClick={() => setActiveTab('systems')}
          >
            <Cpu size={14} />
            <span>SYSTEMS</span>
          </button>

          <button
            type="button"
            className={`terminal-tab-btn ${activeTab === 'sensors' ? 'active' : ''}`}
            onClick={() => setActiveTab('sensors')}
          >
            <Radio size={14} />
            <span>SENSORS</span>
          </button>

          <button
            type="button"
            className={`terminal-tab-btn ${activeTab === 'control' ? 'active' : ''}`}
            onClick={() => setActiveTab('control')}
          >
            <Gamepad2 size={14} />
            <span>CONTROL</span>
          </button>
        </nav>

        {/* Center Viewport Stage */}
        <div className="terminal-stage">
          <div className="stage-grid-overlay" />

          {/* Mode Tag */}
          <div className="stage-mode-tag">
            CAD_MODE: {activeTab.toUpperCase()}
          </div>

          {/* Active View Display */}
          {activeTab === 'overview' && (
            <div className="cad-render-wrapper">
              <img
                src="/images/rov-cad-assembled@2x.png"
                alt="VIKRANT Underwater ROV Assembled CAD Render"
                className="cad-render-img"
              />
            </div>
          )}

          {activeTab === 'assembly' && (
            <div className="cad-render-wrapper">
              <img
                src="/images/rov-cad-exploded@2x.png"
                alt="VIKRANT Underwater ROV Exploded Assembly View"
                className="cad-render-img"
              />
            </div>
          )}

          {activeTab === 'systems' && (
            <div className="tab-info-panel">
              <div className="info-row">
                <span className="info-label">PROPULSION:</span>
                <span className="info-val">8-Thruster Vectored Array</span>
              </div>
              <div className="info-row">
                <span className="info-label">POWER BUS:</span>
                <span className="info-val">14.8V 4S LiPo // Isolated ESCs</span>
              </div>
              <div className="info-row">
                <span className="info-label">COMMS BUS:</span>
                <span className="info-val">CAN-FD + Tether Tether Ethernet</span>
              </div>
              <div className="info-row">
                <span className="info-label">AUTOPILOT:</span>
                <span className="info-val">Pixhawk Sub + Companion SBC</span>
              </div>
            </div>
          )}

          {activeTab === 'sensors' && (
            <div className="tab-info-panel">
              <div className="info-row">
                <span className="info-label">DEPTH / PRESS:</span>
                <span className="info-val">Keller Bar30 (0.2cm res)</span>
              </div>
              <div className="info-row">
                <span className="info-label">ORIENTATION:</span>
                <span className="info-val">Dual 9-DOF IMU + Compass</span>
              </div>
              <div className="info-row">
                <span className="info-label">OPTICAL:</span>
                <span className="info-val">Sony IMX 4K Low-Latency</span>
              </div>
              <div className="info-row">
                <span className="info-label">LEAK SENSOR:</span>
                <span className="info-val">Dual Optical Conductivity</span>
              </div>
            </div>
          )}

          {activeTab === 'control' && (
            <div className="tab-info-panel">
              <div className="info-row">
                <span className="info-label">KINEMATICS:</span>
                <span className="info-val">6-DOF Vectored Thrust Matrix</span>
              </div>
              <div className="info-row">
                <span className="info-label">PROTOCOL:</span>
                <span className="info-val">MAVLink 2.0 Sub Telemetry</span>
              </div>
              <div className="info-row">
                <span className="info-label">STABILIZATION:</span>
                <span className="info-val">Active Depth &amp; Heading Hold</span>
              </div>
              <div className="info-row">
                <span className="info-label">INPUT:</span>
                <span className="info-val">Gamepad HID / Autonomous Node</span>
              </div>
            </div>
          )}

          {/* Depth Rating Marker */}
          <div className="stage-depth-tag">
            DEPTH_RATED: 100m // O-RING SEAL
          </div>
        </div>

        {/* Right Orthographic Blueprints */}
        <aside className="terminal-blueprints" aria-label="CAD Orthographic Projections">
          <div className="blueprint-slot">
            <span className="blueprint-label">TOP</span>
            <img src="/images/blueprint-top.png" alt="Top CAD Blueprint" className="blueprint-img" />
          </div>
          <div className="blueprint-slot">
            <span className="blueprint-label">SIDE</span>
            <img src="/images/blueprint-side.png" alt="Side CAD Blueprint" className="blueprint-img" />
          </div>
          <div className="blueprint-slot">
            <span className="blueprint-label">FRONT</span>
            <img src="/images/blueprint-front.png" alt="Front CAD Blueprint" className="blueprint-img" />
          </div>
        </aside>
      </div>
    </div>
  );
}
