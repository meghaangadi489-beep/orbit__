import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { ABOUT_PERSPECTIVES, EDUCATION_DATA } from '../data/portfolioData';
import './AboutEducation.css';

export const AboutEducation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(ABOUT_PERSPECTIVES[0].id);

  const currentPerspective =
    ABOUT_PERSPECTIVES.find((p) => p.id === activeTab) || ABOUT_PERSPECTIVES[0];

  return (
    <section id="about" className="portfolio-section">
      <div className="cockpit-container">
        <div>
          <span className="section-index">01. About &amp; Academic Foundation</span>
          <h2 className="section-heading">
            Bridging algorithmic fundamentals with applied AI &amp; full-stack engineering.
          </h2>
          <p className="section-lead">
            A closer look at my engineering mindset, specialization in Artificial Intelligence and
            Machine Learning, and undergraduate training at REVA University.
          </p>
        </div>

        <div className="about-edu-grid">
          {/* Left Panel: About Me Interactive Perspectives */}
          <div className="glass-panel glass-panel-interactive about-panel">
            <div>
              <div className="segmented-bar about-tab-bar" role="tablist" aria-label="About Me perspectives">
                {ABOUT_PERSPECTIVES.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`segmented-btn ${activeTab === tab.id ? 'is-active' : ''}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <h3 className="about-perspective-heading">{currentPerspective.heading}</h3>
              <p className="about-perspective-body">{currentPerspective.body}</p>
            </div>

            <ul className="about-focus-list">
              {currentPerspective.focusPoints.map((point, idx) => (
                <li key={point} className="about-focus-item">
                  <span className="about-focus-index">0{idx + 1}.</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Panel: Education — REVA University */}
          <article id="education" className="glass-panel glass-panel-violet edu-panel">
            <div>
              <div className="edu-header-meta">
                <span className="edu-section-tag">Academic Formation</span>
                <span className="edu-location-tag">{EDUCATION_DATA.location}</span>
              </div>

              <div className="flex items-center gap-2.5 mt-4">
                <GraduationCap size={20} className="text-[#4cd7f6]" aria-hidden="true" />
                <span className="font-mono-code text-xs text-slate-400">
                  {EDUCATION_DATA.trackLabel}
                </span>
              </div>

              <h3 className="edu-university-name">{EDUCATION_DATA.institution}</h3>
              <p className="edu-degree-title">{EDUCATION_DATA.degree}</p>
              <p className="edu-spec-title">{EDUCATION_DATA.specialization}</p>
              <p className="edu-summary">{EDUCATION_DATA.summary}</p>
            </div>

            <div className="edu-coursework-block">
              <p className="edu-coursework-label">Core Coursework &amp; Labs</p>
              <div className="edu-coursework-inline">
                {EDUCATION_DATA.coursework.map((course, index) => (
                  <React.Fragment key={course}>
                    <span>{course}</span>
                    {index < EDUCATION_DATA.coursework.length - 1 && (
                      <span className="meta-sep" aria-hidden="true"> · </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
