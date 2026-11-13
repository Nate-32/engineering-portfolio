import './liquid-background.css';

export default function LiquidBackground() {
  return (
    <div className="liquid-bg-container" aria-hidden="true">
      <div className="ambient-glow-pink" />
      <div className="ambient-glow-cyan" />
      <div className="grid-marker marker-top-left">SYS_REF: 42.18 // 01</div>
      <div className="grid-marker marker-hero-center">COORDINATE [X: 840.2 Y: 220.5]</div>
      <div className="grid-marker marker-bottom-right">FRAME_LAT: 25.7617° N // MIAMI SECTOR</div>
    </div>
  );
}
