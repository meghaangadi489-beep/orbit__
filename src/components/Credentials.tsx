import React from 'react';
import { Award, Trophy } from 'lucide-react';
import { CERTIFICATIONS_DATA, ACHIEVEMENTS_DATA } from '../data/portfolioData';
import './Credentials.css';

export const Credentials: React.FC = () => {
  return (
    <section id="credentials" className="portfolio-section">
      <div className="cockpit-container">
        {/* Part A: Certifications (IBM & Wadhwani) */}
        <div>
          <span className="section-index">04. Verified Certifications</span>
          <h2 className="section-heading">
            Industry credentials from IBM and Wadhwani Foundation.
          </h2>
          <p className="section-lead">
            Structured training reinforcing applied Python machine learning workflows, analytical
            problem decomposition, and collaborative software execution.
          </p>
        </div>

        <div className="certifications-grid">
          {CERTIFICATIONS_DATA.map((cert, index) => (
            <article
              key={cert.id}
              className={`glass-panel ${
                index === 0 ? 'glass-panel-interactive' : 'glass-panel-emerald'
              } cert-card`}
            >
              <div>
                <div className="cert-issuer-bar">
                  <div className="flex items-center gap-2">
                    <Award size={18} className="text-cyan-400" aria-hidden="true" />
                    <span className="cert-issuer-name">{cert.issuer}</span>
                  </div>
                  <span className="cert-focus-tag">{cert.credentialFocus}</span>
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <div className="meta-inline mb-3.5">
                  <span>{cert.domain}</span>
                </div>
                <p className="cert-summary">{cert.summary}</p>
              </div>

              <ul className="cert-competencies-list">
                {cert.competencies.map((comp, idx) => (
                  <li key={comp} className="cert-comp-item">
                    <span className="text-purple-400">0{idx + 1}. </span>
                    {comp}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Part B: Achievements & Hackathon Participation */}
        <div id="achievements" className="achievements-subblock">
          <div>
            <span className="section-index">05. Achievements &amp; Hackathons</span>
            <h2 className="section-heading">
              Hackathon prototyping and engineering milestones.
            </h2>
            <p className="section-lead">
              Hands-on participation in competitive innovation sprints, low-level graphics builds,
              and full-stack application engineering.
            </p>
          </div>

          <div className="achievements-grid">
            {ACHIEVEMENTS_DATA.map((ach) => (
              <article
                key={ach.id}
                className="glass-panel glass-panel-violet achievement-card"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="achievement-cat">
                      {ach.index}. {ach.category}
                    </span>
                    <Trophy size={15} className="text-purple-400" aria-hidden="true" />
                  </div>
                  <h3 className="achievement-title">{ach.title}</h3>
                  <p className="achievement-org">{ach.organization}</p>
                  <p className="achievement-desc">{ach.description}</p>
                </div>

                <div className="achievement-outcomes">
                  {ach.outcomes.map((outcome) => (
                    <div key={outcome} className="achievement-outcome-line">
                      <span className="text-emerald-400 mr-2">—</span>
                      {outcome}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
