import './liquid-background.css';

export default function LiquidBackground() {
  return (
    <div className="liquid-bg-container" aria-hidden="true">
      <div className="vice-backdrop-image" />
      <div className="vice-backdrop-scrim" />
      <div className="ambient-glow-sunset" />
      <div className="ambient-glow-cyan" />
      <div className="technical-grid-overlay" />
    </div>
  );
}
