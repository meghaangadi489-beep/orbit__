import React, { useState } from 'react';
import { Copy, Check, Github, Linkedin, Mail, Send, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import './Contact.css';

interface ContactProps {
  onDownloadResume: () => void;
}

const INQUIRY_TOPICS = [
  'Internship / Full-Time Role',
  'AI & ML Research Collaboration',
  'Hackathon Team Invitation',
  'Project Discussion',
];

export const Contact: React.FC<ContactProps> = ({ onDownloadResume }) => {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    topic: string;
    message: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }
    if (!senderEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmittedData({
      name: senderName.trim(),
      email: senderEmail.trim(),
      topic,
      message: message.trim(),
    });
  };

  return (
    <>
      <section id="contact" className="portfolio-section">
        <div className="cockpit-container">
          <div>
            <span className="section-index">06. Direct Channel</span>
            <h2 className="section-heading">
              Let&apos;s collaborate on AI engineering, internships, or web systems.
            </h2>
            <p className="section-lead">
              Reach out directly via email, connect on GitHub and LinkedIn, or send a structured
              message below.
            </p>
          </div>

          <div className="contact-grid">
            {/* Left Column: Direct Channels & Resume */}
            <div className="glass-panel contact-info-panel">
              <div className="contact-channel-list">
                <div className="contact-channel-row">
                  <div>
                    <span className="contact-channel-label">Primary Email</span>
                    <a href={`mailto:${PROFILE_INFO.email}`} className="contact-channel-val">
                      {PROFILE_INFO.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="copy-email-btn"
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-channel-row">
                  <div>
                    <span className="contact-channel-label">GitHub Profile</span>
                    <a
                      href={PROFILE_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel-val"
                    >
                      github.com/meghaangadi
                    </a>
                  </div>
                  <a
                    href={PROFILE_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-email-btn"
                    aria-label="Open GitHub profile"
                  >
                    <Github size={13} />
                    <ArrowUpRight size={13} />
                  </a>
                </div>

                <div className="contact-channel-row">
                  <div>
                    <span className="contact-channel-label">LinkedIn Network</span>
                    <a
                      href={PROFILE_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel-val"
                    >
                      linkedin.com/in/megha-angadi-795619384
                    </a>
                  </div>
                  <a
                    href={PROFILE_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-email-btn"
                    aria-label="Open LinkedIn profile"
                  >
                    <Linkedin size={13} />
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-400/12 flex flex-col gap-3.5">
                <div className="meta-inline">
                  <span>{PROFILE_INFO.university}</span>
                  <span className="meta-sep" aria-hidden="true">·</span>
                  <span>{PROFILE_INFO.location}</span>
                </div>
                <div>
                  <button type="button" onClick={onDownloadResume} className="btn-cyber-ghost">
                    <Download size={15} aria-hidden="true" />
                    <span>Download Full Resume (PDF)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Functional Contact Form UI */}
            <div className="glass-panel contact-form-panel">
              {submittedData ? (
                <div className="form-success-card animate-reveal">
                  <h3 className="font-display text-xl font-semibold mb-2 text-slate-50">
                    Message Ready for {PROFILE_INFO.name}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4.5 leading-relaxed">
                    Thank you, <strong className="text-slate-50">{submittedData.name}</strong>.
                    Your inquiry regarding <strong className="text-emerald-400">{submittedData.topic}</strong> has
                    been recorded in this session. You can also launch your email client with the
                    message pre-filled.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent(
                        `[${submittedData.topic}] Message from ${submittedData.name}`
                      )}&body=${encodeURIComponent(
                        `${submittedData.message}\n\n— ${submittedData.name} (${submittedData.email})`
                      )}`}
                      className="btn-cyber-primary"
                    >
                      <Mail size={15} aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setSenderName('');
                        setSenderEmail('');
                        setMessage('');
                      }}
                      className="btn-cyber-ghost"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-field">
                    <span className="form-label">Select Inquiry Topic</span>
                    <div className="segmented-bar" role="group" aria-label="Inquiry topic">
                      {INQUIRY_TOPICS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTopic(t)}
                          className={`segmented-btn ${topic === t ? 'is-active' : ''}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-grid-two">
                    <div className="form-field">
                      <label htmlFor="contact-name" className="form-label">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className="obsidian-input"
                        placeholder="e.g., Priya Sharma"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email" className="form-label">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className="obsidian-input"
                        placeholder="name@company.com"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message" className="form-label">
                      Project or Opportunity Details
                    </label>
                    <textarea
                      id="contact-message"
                      className="obsidian-textarea"
                      placeholder="Share details about the role, project, or collaboration..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  {error && <p className="form-error-msg">{error}</p>}

                  <button type="submit" className="btn-cyber-primary">
                    <Send size={15} aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="portfolio-footer">
        <div className="cockpit-container footer-inner">
          <p className="footer-copy">
            © {new Date().getFullYear()} {PROFILE_INFO.name} · Computer Science &amp; Engineering
            (AI &amp; ML), REVA University
          </p>
          <div className="footer-links">
            <a href="#top" className="footer-link">
              Back to Top
            </a>
            <a
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub
            </a>
            <a
              href={PROFILE_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <button type="button" onClick={onDownloadResume} className="footer-link">
              Resume PDF
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
