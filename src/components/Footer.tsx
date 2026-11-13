import './footer.css';

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" id="contact" aria-label="Site Footer">
      <div className="footer-inner">
        <div className="footer-top-row">
          {/* Brand & Mission */}
          <div className="footer-brand-col">
            <div className="footer-monogram-wrap">
              <span className="footer-monogram">NP</span>
              <span className="footer-brand-title">Nisarg Patel</span>
            </div>
            <p className="footer-desc">
              Engineering beyond convention. Advancing robotics, autonomous systems,
              embedded hardware architectures, and intelligent machines.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="footer-links-col">
            <span className="footer-col-heading">Navigation</span>
            <a href="#home" className="footer-link" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>
              Home
            </a>
            <a href="#domains" className="footer-link" onClick={(e) => { e.preventDefault(); scrollTo('domains'); }}>
              Engineering Domains
            </a>
            <a href="#projects" className="footer-link" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }}>
              Selected Work
            </a>
            <a href="#about" className="footer-link" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>
              About
            </a>
          </div>

          {/* Contact Section Placeholder (No invented details) */}
          <div className="footer-contact-col" id="about">
            <span className="footer-col-heading">Collaboration</span>
            <div className="contact-placeholder-box">
              <div className="contact-box-title">Research &amp; Inquiries</div>
              <p className="contact-box-text">
                Available for engineering technical consultation, autonomous systems
                design, and advanced robotics research inquiries.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-status-pill">
            <span className="pulse-dot" />
            <span>SYSTEM STABLE // 2026.11</span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Nisarg Patel. All rights reserved.
          </div>

          <div>
            REACT 19 · TYPESCRIPT · VITE · LIQUID GLASS
          </div>
        </div>
      </div>
    </footer>
  );
}
