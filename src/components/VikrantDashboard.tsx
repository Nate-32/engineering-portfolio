import React from 'react';
import { Carousel } from '@ant-design/react-icons';

const VikrantDashboard = () => {
  return (
    <div className="vikrant-dashboard">
      <h2 className="dashboard-title">VIKRANT ROV Hero Dashboard</h2>
      <div className="cad-switcher">
        <button onClick={() => window.location.hash = '#assembled'}>Assembled View</button>
        <button onClick={() => window.location.hash = '#exploded'}>Exploded View</button>
      </div>
      <img src="/images/rov-cad-assembled.png" alt="Assembled CAD" className="cad-model" />
      <img src="/images/rov-cad-exploded@2x.png" alt="Exploded CAD" className="cad-model" />
      <div className="hud-labels">
        <p className="label">PROJECT STATUS: In Development</p>
        <p className="label">HARDWARE ARCHITECTURE: Modular ROV Platform</p>
        <p className="label">COMMUNICATION INTERFACE: MAVLink over LoRa</p>
        <p className="label">PERCEPTION SYSTEM: Stereo Vision & IMU Fusion</p>
        <p className="label">DEVELOPMENT STAGE: Prototype Testing</p>
      </div>
    </div>
  );
};

export default VikrantDashboard;