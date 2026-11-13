import type { DomainId } from '../data/portfolioData';

export function DomainDiagram({ id }: { id: DomainId }) {
  switch (id) {
    case 'robotics':
      return (
        <svg viewBox="0 0 240 100" className="domain-svg" aria-hidden="true">
          <defs>
            <linearGradient id="robGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#ff2e93" />
            </linearGradient>
          </defs>
          <path d="M20 82 H220" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <rect x="34" y="66" width="38" height="16" rx="3" fill="rgba(0,229,255,0.12)" stroke="#00e5ff" strokeWidth="1.2" />
          <path d="M53 66 L76 36 L118 28 L148 48" fill="none" stroke="url(#robGrad)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="53" cy="66" r="4.5" fill="#0b0818" stroke="#00e5ff" strokeWidth="1.5" />
          <circle cx="76" cy="36" r="4.5" fill="#0b0818" stroke="#ff2e93" strokeWidth="1.5" />
          <circle cx="118" cy="28" r="4.5" fill="#0b0818" stroke="#00e5ff" strokeWidth="1.5" />
          <path d="M148 48 L158 42 M148 48 L158 54" stroke="#ff2e93" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="172" y="22" width="46" height="44" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" strokeDasharray="3 3" />
          <text x="195" y="42" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="JetBrains Mono, monospace">CONTROL</text>
          <text x="195" y="54" textAnchor="middle" fill="#00e5ff" fontSize="8" fontFamily="JetBrains Mono, monospace">LOOP</text>
        </svg>
      );

    case 'uav':
      return (
        <svg viewBox="0 0 240 100" className="domain-svg" aria-hidden="true">
          <line x1="65" y1="26" x2="175" y2="74" stroke="rgba(203,213,225,0.45)" strokeWidth="2" />
          <line x1="175" y1="26" x2="65" y2="74" stroke="rgba(203,213,225,0.45)" strokeWidth="2" />
          <ellipse cx="65" cy="26" rx="22" ry="7" fill="rgba(0,229,255,0.1)" stroke="#00e5ff" strokeWidth="1.2" />
          <ellipse cx="175" cy="26" rx="22" ry="7" fill="rgba(255,46,147,0.1)" stroke="#ff2e93" strokeWidth="1.2" />
          <ellipse cx="65" cy="74" rx="22" ry="7" fill="rgba(255,46,147,0.1)" stroke="#ff2e93" strokeWidth="1.2" />
          <ellipse cx="175" cy="74" rx="22" ry="7" fill="rgba(0,229,255,0.1)" stroke="#00e5ff" strokeWidth="1.2" />
          <rect x="102" y="38" width="36" height="24" rx="5" fill="#100c22" stroke="#00e5ff" strokeWidth="1.4" />
          <circle cx="120" cy="50" r="3.5" fill="#ff2e93" />
          <path d="M120 14 V24 M115 18 L120 13 L125 18" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'underwater':
      return (
        <svg viewBox="0 0 240 100" className="domain-svg" aria-hidden="true">
          <path d="M16 20 Q 60 12 120 20 T 224 20" fill="none" stroke="rgba(0,229,255,0.28)" strokeWidth="1.2" />
          <rect x="66" y="34" width="108" height="36" rx="8" fill="rgba(0,229,255,0.08)" stroke="#00e5ff" strokeWidth="1.4" />
          <rect x="61" y="32" width="8" height="40" rx="2" fill="#15102b" stroke="#ff2e93" strokeWidth="1.2" />
          <rect x="171" y="32" width="8" height="40" rx="2" fill="#15102b" stroke="#ff2e93" strokeWidth="1.2" />
          <circle cx="96" cy="52" r="9" fill="rgba(255,255,255,0.04)" stroke="#cbd5e1" strokeWidth="1.1" />
          <circle cx="96" cy="52" r="3" fill="#00e5ff" />
          <rect x="116" y="43" width="42" height="18" rx="3" fill="rgba(255,46,147,0.14)" stroke="rgba(255,46,147,0.6)" strokeWidth="1" />
          <rect x="44" y="44" width="14" height="16" rx="2" fill="rgba(0,229,255,0.18)" stroke="#00e5ff" strokeWidth="1.1" />
          <rect x="182" y="44" width="14" height="16" rx="2" fill="rgba(0,229,255,0.18)" stroke="#00e5ff" strokeWidth="1.1" />
          <line x1="76" y1="76" x2="164" y2="76" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
        </svg>
      );

    case 'embedded':
      return (
        <svg viewBox="0 0 240 100" className="domain-svg" aria-hidden="true">
          <rect x="86" y="24" width="68" height="52" rx="6" fill="#110d24" stroke="#00e5ff" strokeWidth="1.4" />
          <rect x="102" y="38" width="36" height="24" rx="2" fill="rgba(255,46,147,0.14)" stroke="#ff2e93" strokeWidth="1" />
          <text x="120" y="53" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">MCU</text>
          {[32, 44, 56, 68].map((y) => (
            <g key={y}>
              <line x1="50" y1={y} x2="86" y2={y} stroke="rgba(0,229,255,0.55)" strokeWidth="1.3" />
              <line x1="154" y1={y} x2="190" y2={y} stroke="rgba(255,46,147,0.55)" strokeWidth="1.3" />
            </g>
          ))}
          <circle cx="46" cy="32" r="2.5" fill="#00e5ff" />
          <circle cx="46" cy="56" r="2.5" fill="#00e5ff" />
          <circle cx="194" cy="44" r="2.5" fill="#ff2e93" />
          <circle cx="194" cy="68" r="2.5" fill="#ff2e93" />
        </svg>
      );

    case 'vision':
      return (
        <svg viewBox="0 0 240 100" className="domain-svg" aria-hidden="true">
          <rect x="34" y="18" width="172" height="64" rx="6" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.14)" />
          <circle cx="96" cy="50" r="21" fill="rgba(0,229,255,0.08)" stroke="#00e5ff" strokeWidth="1.3" />
          <circle cx="96" cy="50" r="10" fill="rgba(255,46,147,0.15)" stroke="#ff2e93" strokeWidth="1.2" />
          <circle cx="96" cy="50" r="3" fill="#f8fafc" />
          <path d="M142 32 H152 M142 32 V42 M186 32 H176 M186 32 V42 M142 68 H152 M142 68 V58 M186 68 H176 M186 68 V58" stroke="#00e5ff" strokeWidth="1.6" fill="none" />
          <rect x="148" y="38" width="32" height="24" rx="2" fill="rgba(255,46,147,0.16)" stroke="#ff2e93" strokeWidth="1" />
          <text x="164" y="53" textAnchor="middle" fill="#f8fafc" fontSize="8" fontFamily="JetBrains Mono, monospace">OBJ</text>
        </svg>
      );

    case 'simulation':
      return (
        <svg viewBox="0 0 240 100" className="domain-svg" aria-hidden="true">
          <rect x="24" y="32" width="54" height="34" rx="5" fill="rgba(0,229,255,0.1)" stroke="#00e5ff" strokeWidth="1.2" />
          <text x="51" y="52" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">ROS 2</text>
          <rect x="96" y="18" width="52" height="28" rx="5" fill="rgba(255,46,147,0.12)" stroke="#ff2e93" strokeWidth="1.2" />
          <text x="122" y="35" textAnchor="middle" fill="#f8fafc" fontSize="8" fontFamily="JetBrains Mono, monospace">MAVLink</text>
          <rect x="96" y="56" width="52" height="28" rx="5" fill="rgba(157,78,221,0.16)" stroke="#9d4edd" strokeWidth="1.2" />
          <text x="122" y="73" textAnchor="middle" fill="#f8fafc" fontSize="8" fontFamily="JetBrains Mono, monospace">Gazebo</text>
          <rect x="166" y="32" width="50" height="34" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <text x="191" y="52" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="JetBrains Mono, monospace">SITL</text>
          <path d="M78 44 L96 34 M78 54 L96 68 M148 34 L166 44 M148 68 L166 54" stroke="#94a3b8" strokeWidth="1.2" />
        </svg>
      );
  }
}
