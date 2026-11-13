import React from 'react';
import { Settings } from 'react-icons/fi';

const EngineeringDomains = () => {
  return (
    <div className="engineering-domains">
      <section className="domain">
        <img src="/images/robotics-neon@2x.svg" alt="Robotics" className="domain-icon" />
        <h3>Robotics</h3>
        <p>Articulated robotic arm with joint kinematics and control algorithms.</p>
      </section>
      <section className="domain">
        <img src="/images/uav-neon@2x.svg" alt="UAV" className="domain-icon" />
        <h3>UAV</h3>
        <p>Multirotor schematic with rotor, flight controller, and telemetry.</p>
      </section>
      <section className="domain">
        <img src="/images/embedded-neon@2x.svg" alt="Embedded" className="domain-icon" />
        <h3>Embedded</h3>
        <p>STM32 microcontroller and PCB trace layout.</p>
      </section>
      <section className="domain">
        <img src="/images/computer-vision-neon@2x.svg" alt="Computer Vision" className="domain-icon" />
        <h3>Computer Vision</h3>
        <p>Camera optics, detection frame, and scanning visualization.</p>
      </section>
    </div>
  );
};

export default EngineeringDomains;