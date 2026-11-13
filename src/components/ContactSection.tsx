import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';
import './contact-section.css';

export default function ContactSection() {
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState('');
  const [copied, setCopied] = useState(false);

  const hasEmail = Boolean(PROFILE_CONFIG.email.trim());
  const hasLinkedIn = Boolean(PROFILE_CONFIG.linkedinUrl.trim());

  const handlePrepareMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const subject = topic.trim() || 'Engineering Portfolio Inquiry';
    const body = senderName.trim()
      ? `Hi Nisarg,\n\nMy name is ${senderName.trim()}. I am reaching out regarding ${subject}.`
      : `Hi Nisarg,\n\nI am reaching out regarding ${subject}.`;

    if (hasEmail) {
      window.location.href = `mailto:${PROFILE_CONFIG.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section-shell" id="contact" aria-label="Contact">
      <div className="section-header">
        <div>
          <span className="section-kicker">Contact</span>
          <h2 className="section-heading">Connect &amp; Collaborate</h2>
        </div>
        <p className="section-lead">
          Open to robotics, embedded systems, UAV simulation, and hardware-software collaboration.
        </p>
      </div>

      <div className="contact-panel-grid">
        <div className="contact-channels-card">
          <div className="contact-channel-item">
            <span className="channel-label">GitHub Profile</span>
            <a
              href={PROFILE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-link"
            >
              <span>{PROFILE_CONFIG.githubUrl}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="contact-channel-item">
            <span className="channel-label">Email</span>
            {hasEmail ? (
              <a href={`mailto:${PROFILE_CONFIG.email}`} className="channel-link">
                <Mail size={15} />
                <span>{PROFILE_CONFIG.email}</span>
              </a>
            ) : (
              <p className="channel-configurable">
                Configurable in <code>src/data/portfolioData.ts</code> (<code>PROFILE_CONFIG.email</code>)
              </p>
            )}
          </div>

          <div className="contact-channel-item">
            <span className="channel-label">Additional Social Link</span>
            {hasLinkedIn ? (
              <a
                href={PROFILE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-link"
              >
                <span>{PROFILE_CONFIG.linkedinUrl}</span>
                <ArrowUpRight size={15} />
              </a>
            ) : (
              <p className="channel-configurable">
                Configurable in <code>src/data/portfolioData.ts</code> (<code>PROFILE_CONFIG.linkedinUrl</code>)
              </p>
            )}
          </div>
        </div>

        <form className="contact-composer-card" onSubmit={handlePrepareMessage}>
          <h3 className="composer-title">
            {hasEmail ? 'Send an Email Draft' : 'Prepare Inquiry Note'}
          </h3>
          <p className="composer-desc">
            {hasEmail
              ? 'Opens your default email client pre-filled with your topic.'
              : 'No email address is configured yet. Format a clean inquiry note and copy it to your clipboard, or connect via GitHub.'}
          </p>

          <div className="composer-field">
            <label htmlFor="contact-name" className="composer-label">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              className="composer-input"
              placeholder="Optional"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
            />
          </div>

          <div className="composer-field">
            <label htmlFor="contact-topic" className="composer-label">
              Project or Topic
            </label>
            <input
              id="contact-topic"
              type="text"
              className="composer-input"
              placeholder="e.g., VIKRANT ROV, MAVLink LoRa, Embedded Firmware"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div className="composer-actions">
            <button type="submit" className="composer-submit-btn">
              {hasEmail ? (
                <>
                  <Mail size={15} />
                  <span>Open Email Draft</span>
                </>
              ) : copied ? (
                <>
                  <Check size={15} />
                  <span>Copied Inquiry Note</span>
                </>
              ) : (
                <>
                  <Copy size={15} />
                  <span>Copy Inquiry Note</span>
                </>
              )}
            </button>

            <a
              href={PROFILE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="composer-github-btn"
            >
              <span>Visit GitHub</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
