import React, { useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import './Hero.css';

interface HeroProps {
  onDownloadResume: () => void;
}

const UPLOADED_PROFILE_PHOTO = '/assets/aistudio/Professional_South_Asian_Headshot_ad232e4c.png';

export const Hero: React.FC<HeroProps> = ({ onDownloadResume }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="hero-section">
      <div className="hero-ambient-glow" aria-hidden="true" />

      <div className="cockpit-container">
        <div className="hero-split">
          {/* Left Column: Name, Introduction & Primary Actions */}
          <div className="hero-copy-col animate-reveal">
            <div className="hero-kicker">{PROFILE_INFO.heroKicker}</div>
            <p className="hero-name-intro">Hello, I&apos;m {PROFILE_INFO.name}</p>
            <h1 className="hero-headline">
              Engineering <span className="hero-headline-accent">intelligent AI systems</span>,
              low-level graphics, and modern web platforms.
            </h1>
            <p className="hero-lead">{PROFILE_INFO.heroLead}</p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-cyber-primary">
                <span>Explore Projects</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <button type="button" onClick={onDownloadResume} className="btn-cyber-ghost">
                <Download size={15} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            <div className="hero-socials-row">
              <a
                href={PROFILE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a href={`mailto:${PROFILE_INFO.email}`} className="hero-social-link">
                <Mail size={16} aria-hidden="true" />
                <span>{PROFILE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Uploaded Personal Photograph in Glowing Circular Frame */}
          <div className="hero-portrait-card animate-reveal animate-delay-1">
            <div className="portrait-frame-top">
              <span className="portrait-frame-coord">BLR · 13.1155° N, 77.6350° E</span>
              <span className="portrait-frame-spec">AI &amp; ML · CSE</span>
            </div>

            <div className="portrait-visual-stage">
              <div className="portrait-orbital-ring" aria-hidden="true" />
              <div className="portrait-neon-ring">
                <div className="portrait-inner-bezel">
                  {!imgError ? (
                    <img
                      src={UPLOADED_PROFILE_PHOTO}
                      alt="Megha Angadi — Computer Science Engineering (AI & ML) student at REVA University"
                      className="portrait-photo-img"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="portrait-fallback-initials" aria-label="Megha Angadi">
                      MA
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="portrait-caption-bar">
              <div>
                <h2 className="portrait-caption-name">{PROFILE_INFO.name}</h2>
                <div className="meta-inline mt-1">
                  <span>CSE (AI &amp; ML)</span>
                  <span className="meta-sep" aria-hidden="true">·</span>
                  <span>REVA University</span>
                </div>
              </div>
              <p className="portrait-caption-sub">Open to Internships</p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Engineering Summary Row */}
        <div className="hero-metrics-strip animate-reveal animate-delay-2">
          <div className="hero-metric-tile">
            <div className="hero-metric-value">B.Tech AI &amp; ML</div>
            <div className="hero-metric-label">REVA University · CSE</div>
          </div>
          <div className="hero-metric-tile">
            <div className="hero-metric-value">04 Core Systems</div>
            <div className="hero-metric-label">AI · C Graphics · FinTech · Web</div>
          </div>
          <div className="hero-metric-tile">
            <div className="hero-metric-value">09 Technologies</div>
            <div className="hero-metric-label">C &amp; Python to React.js &amp; SQL</div>
          </div>
          <div className="hero-metric-tile">
            <div className="hero-metric-value">IBM &amp; Wadhwani</div>
            <div className="hero-metric-label">Certified Credentials &amp; Hackathons</div>
          </div>
        </div>
      </div>
    </section>
  );
};
