interface ProjectDiagramProps {
  type: 'vikrant' | 'lora' | 'uav' | 'fc';
}

export function ProjectDiagram({ type }: ProjectDiagramProps) {
  if (type === 'lora') {
    return (
      <div className="diagram-frame">
        <div className="diagram-caption-bar">
          <span>Communication Flow: Half-Duplex MAVLink over SX1278 LoRa</span>
        </div>
        <svg viewBox="0 0 760 220" className="arch-svg" role="img" aria-label="MAVLink over LoRa half-duplex communication flow diagram">
          <defs>
            <marker id="arrowCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#00e5ff" />
            </marker>
            <marker id="arrowPink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff2e93" />
            </marker>
          </defs>

          {/* Vehicle Side Group */}
          <rect x="16" y="20" width="308" height="176" rx="10" fill="rgba(0,229,255,0.04)" stroke="rgba(0,229,255,0.28)" strokeDasharray="4 4" />
          <text x="30" y="42" fill="#00e5ff" fontSize="11" fontFamily="JetBrains Mono, monospace">VEHICLE NODE</text>

          <rect x="30" y="68" width="84" height="72" rx="6" fill="#120e24" stroke="#00e5ff" strokeWidth="1.4" />
          <text x="72" y="100" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">Pixhawk</text>
          <text x="72" y="116" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">MAVLink</text>

          <rect x="142" y="68" width="76" height="72" rx="6" fill="#120e24" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="180" y="100" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">ESP32</text>
          <text x="180" y="116" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Bridge</text>

          <rect x="244" y="68" width="66" height="72" rx="6" fill="#120e24" stroke="#ff2e93" strokeWidth="1.4" />
          <text x="277" y="100" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">SX1278</text>
          <text x="277" y="116" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">LoRa RF</text>

          <line x1="114" y1="104" x2="140" y2="104" stroke="#00e5ff" strokeWidth="1.5" markerEnd="url(#arrowCyan)" />
          <text x="127" y="94" textAnchor="middle" fill="#00e5ff" fontSize="9" fontFamily="JetBrains Mono, monospace">UART</text>

          <line x1="218" y1="104" x2="242" y2="104" stroke="#00e5ff" strokeWidth="1.5" markerEnd="url(#arrowCyan)" />
          <text x="230" y="94" textAnchor="middle" fill="#00e5ff" fontSize="9" fontFamily="JetBrains Mono, monospace">SPI</text>

          {/* Half-Duplex RF Link */}
          <path d="M316 94 H444" stroke="#ff2e93" strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#arrowPink)" />
          <path d="M444 116 H316" stroke="#00e5ff" strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#arrowCyan)" />
          <text x="380" y="82" textAnchor="middle" fill="#ff2e93" fontSize="10" fontFamily="JetBrains Mono, monospace">TX / RX TURNAROUND</text>
          <text x="380" y="136" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono, monospace">HALF-DUPLEX RF</text>

          {/* Ground Side Group */}
          <rect x="436" y="20" width="308" height="176" rx="10" fill="rgba(255,46,147,0.04)" stroke="rgba(255,46,147,0.28)" strokeDasharray="4 4" />
          <text x="450" y="42" fill="#ff2e93" fontSize="11" fontFamily="JetBrains Mono, monospace">GROUND STATION</text>

          <rect x="450" y="68" width="66" height="72" rx="6" fill="#120e24" stroke="#ff2e93" strokeWidth="1.4" />
          <text x="483" y="100" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">SX1278</text>
          <text x="483" y="116" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">LoRa RF</text>

          <rect x="542" y="68" width="76" height="72" rx="6" fill="#120e24" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="580" y="100" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">ESP32</text>
          <text x="580" y="116" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Bridge</text>

          <rect x="644" y="68" width="86" height="72" rx="6" fill="#120e24" stroke="#00e5ff" strokeWidth="1.4" />
          <text x="687" y="100" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">GCS Host</text>
          <text x="687" y="116" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Telemetry</text>

          <line x1="516" y1="104" x2="540" y2="104" stroke="#00e5ff" strokeWidth="1.5" markerEnd="url(#arrowCyan)" />
          <text x="528" y="94" textAnchor="middle" fill="#00e5ff" fontSize="9" fontFamily="JetBrains Mono, monospace">SPI</text>

          <line x1="618" y1="104" x2="642" y2="104" stroke="#00e5ff" strokeWidth="1.5" markerEnd="url(#arrowCyan)" />
          <text x="630" y="94" textAnchor="middle" fill="#00e5ff" fontSize="9" fontFamily="JetBrains Mono, monospace">USB</text>
        </svg>
      </div>
    );
  }

  if (type === 'vikrant') {
    return (
      <div className="diagram-frame">
        <div className="diagram-caption-bar">
          <span>System Architecture: VIKRANT ROV Compute, Control &amp; Pressure Housing</span>
        </div>
        <svg viewBox="0 0 760 220" className="arch-svg" role="img" aria-label="VIKRANT ROV system architecture diagram">
          <rect x="24" y="68" width="118" height="82" rx="8" fill="#120e24" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <text x="83" y="102" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">Surface GCS</text>
          <text x="83" y="120" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Operator Link</text>

          <line x1="142" y1="109" x2="206" y2="109" stroke="#00e5ff" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="174" y="98" textAnchor="middle" fill="#00e5ff" fontSize="9.5" fontFamily="JetBrains Mono, monospace">TETHER</text>

          <rect x="206" y="22" width="528" height="174" rx="12" fill="rgba(0,229,255,0.035)" stroke="#00e5ff" strokeWidth="1.2" strokeDasharray="5 4" />
          <text x="224" y="44" fill="#00e5ff" fontSize="10.5" fontFamily="JetBrains Mono, monospace">ACRYLIC PRESSURE HULL · ENDCAPS · O-RING SEALS</text>

          <rect x="228" y="66" width="150" height="86" rx="8" fill="#120e24" stroke="#ff2e93" strokeWidth="1.4" />
          <text x="303" y="96" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">Raspberry Pi 5</text>
          <text x="303" y="114" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ROS 2 · OpenCV</text>
          <text x="303" y="130" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">Object Detection</text>

          <line x1="378" y1="109" x2="438" y2="109" stroke="#ff2e93" strokeWidth="1.6" />
          <text x="408" y="98" textAnchor="middle" fill="#ff2e93" fontSize="9.5" fontFamily="JetBrains Mono, monospace">MAVLink</text>

          <rect x="438" y="66" width="144" height="86" rx="8" fill="#120e24" stroke="#00e5ff" strokeWidth="1.4" />
          <text x="510" y="96" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">Pixhawk 2.4.8</text>
          <text x="510" y="114" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Flight Controller</text>
          <text x="510" y="130" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">Attitude &amp; Mix</text>

          <line x1="582" y1="88" x2="618" y2="88" stroke="#cbd5e1" strokeWidth="1.3" />
          <line x1="582" y1="130" x2="618" y2="130" stroke="#cbd5e1" strokeWidth="1.3" />

          <rect x="618" y="64" width="96" height="40" rx="6" fill="#15102c" stroke="rgba(255,255,255,0.2)" />
          <text x="666" y="88" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="JetBrains Mono, monospace">Magnetometer</text>

          <rect x="618" y="114" width="96" height="40" rx="6" fill="#15102c" stroke="rgba(255,255,255,0.2)" />
          <text x="666" y="138" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="JetBrains Mono, monospace">Thrusters</text>
        </svg>
      </div>
    );
  }

  if (type === 'uav') {
    return (
      <div className="diagram-frame">
        <div className="diagram-caption-bar">
          <span>Simulation Loop: ArduPilot / Pixhawk, MAVLink, ROS 2 &amp; Gazebo</span>
        </div>
        <svg viewBox="0 0 760 200" className="arch-svg" role="img" aria-label="UAV development and Gazebo ROS 2 simulation loop diagram">
          <rect x="34" y="62" width="146" height="76" rx="8" fill="#120e24" stroke="#00e5ff" strokeWidth="1.4" />
          <text x="107" y="94" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="600">Gazebo Sim</text>
          <text x="107" y="112" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Physics &amp; Sensors</text>

          <line x1="180" y1="100" x2="228" y2="100" stroke="#00e5ff" strokeWidth="1.6" />
          <text x="204" y="89" textAnchor="middle" fill="#00e5ff" fontSize="9" fontFamily="JetBrains Mono, monospace">STATE</text>

          <rect x="228" y="62" width="152" height="76" rx="8" fill="#120e24" stroke="#ff2e93" strokeWidth="1.4" />
          <text x="304" y="94" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="600">ArduPilot / SITL</text>
          <text x="304" y="112" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Pixhawk Stack</text>

          <line x1="380" y1="100" x2="434" y2="100" stroke="#ff2e93" strokeWidth="1.6" />
          <text x="407" y="89" textAnchor="middle" fill="#ff2e93" fontSize="9" fontFamily="JetBrains Mono, monospace">MAVLink</text>

          <rect x="434" y="62" width="144" height="76" rx="8" fill="#120e24" stroke="#9d4edd" strokeWidth="1.4" />
          <text x="506" y="94" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="600">ROS 2 Nodes</text>
          <text x="506" y="112" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Telemetry &amp; Ctrl</text>

          <line x1="578" y1="100" x2="622" y2="100" stroke="#cbd5e1" strokeWidth="1.5" />

          <rect x="622" y="62" width="106" height="76" rx="8" fill="#120e24" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <text x="675" y="94" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="600">GCS</text>
          <text x="675" y="112" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Monitoring</text>

          <path d="M506 138 V166 H107 V138" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="306" y="160" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">CLOSED-LOOP COMMAND &amp; SENSOR FEEDBACK</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="diagram-frame">
      <div className="diagram-caption-bar">
        <span>Avionics Architecture: STM32H743 + ESP32-C6 &amp; Sensor Suite Exploration</span>
      </div>
      <svg viewBox="0 0 760 220" className="arch-svg" role="img" aria-label="Custom flight controller STM32H743 and sensor bus diagram">
        <rect x="270" y="54" width="210" height="112" rx="10" fill="#120e24" stroke="#00e5ff" strokeWidth="1.6" />
        <text x="375" y="98" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700">STM32H743</text>
        <text x="375" y="118" textAnchor="middle" fill="#00e5ff" fontSize="10" fontFamily="JetBrains Mono, monospace">Primary Flight MCU</text>
        <text x="375" y="136" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">HAL · SPI / I2C / UART</text>

        {/* Left Sensors */}
        <rect x="36" y="24" width="166" height="48" rx="6" fill="#15102c" stroke="#ff2e93" strokeWidth="1.2" />
        <text x="119" y="45" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">ICM-42688</text>
        <text x="119" y="61" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">6-Axis IMU</text>
        <line x1="202" y1="48" x2="270" y2="82" stroke="#ff2e93" strokeWidth="1.4" />
        <text x="234" y="56" fill="#ff2e93" fontSize="9" fontFamily="JetBrains Mono, monospace">SPI</text>

        <rect x="36" y="86" width="166" height="48" rx="6" fill="#15102c" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <text x="119" y="107" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">BMP388</text>
        <text x="119" y="123" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">Barometer</text>
        <line x1="202" y1="110" x2="270" y2="110" stroke="#cbd5e1" strokeWidth="1.4" />
        <text x="236" y="103" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">I2C / SPI</text>

        <rect x="36" y="148" width="166" height="48" rx="6" fill="#15102c" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <text x="119" y="169" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">IST8310</text>
        <text x="119" y="185" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">Magnetometer</text>
        <line x1="202" y1="172" x2="270" y2="138" stroke="#cbd5e1" strokeWidth="1.4" />
        <text x="234" y="168" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">I2C</text>

        {/* Right Companion */}
        <rect x="556" y="68" width="168" height="84" rx="8" fill="#15102c" stroke="#9d4edd" strokeWidth="1.4" />
        <text x="640" y="102" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="600">ESP32-C6</text>
        <text x="640" y="120" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Companion</text>
        <text x="640" y="135" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">Connectivity Link</text>
        <line x1="480" y1="110" x2="556" y2="110" stroke="#9d4edd" strokeWidth="1.5" />
        <text x="518" y="100" textAnchor="middle" fill="#9d4edd" fontSize="9" fontFamily="JetBrains Mono, monospace">UART</text>
      </svg>
    </div>
  );
}
