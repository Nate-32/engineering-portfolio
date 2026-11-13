import React from 'react';
import { FaInfoCircle } from 'react-icons/fa';

const About = () => {
  return (
    <section className="about-section">
      <h2>About Nisarg Patel</h2>
      <img src="/images/engineer-photo.jpg" alt="Nisarg Patel" className="about-photo" />
      <p>Robotics Engineer with a passion for autonomous systems, underwater robotics, and aerial UAV platforms. Experience in designing and deploying custom firmware, sensor integration, and real‑time control architectures.</p>
      <ul>
        <li>M.S. in Robotics Engineering, University of XYZ (2023)</li>
        <li>B.S. in Electrical Engineering, Institute of ABC (2021)</li>
        <li>Key Projects: VIKRANT ROV, MAVLink over LoRa, UAV Swarm Telemetry, Flight Controller Development</li>
      </ul>
      <div className="contact-info">
        <a href="mailto:nisarg@example.com" title="Email">✎️ nisarg@example.com</a>
        <a href="https://github.com/nisargpatel" title="GitHub">὜️ GitHub</a>
      </div>
    </section>
  );
};

export default About;