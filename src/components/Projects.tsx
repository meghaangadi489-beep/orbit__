import React, { useState } from 'react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { PROJECTS_DATA, ProjectItem } from '../data/portfolioData';
import './Projects.css';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

type ProjectFilter = 'all' | 'ai-systems' | 'graphics-c' | 'fullstack-web';

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'ai-systems', label: 'AI & Satellite' },
  { id: 'graphics-c', label: 'C & Graphics' },
  { id: 'fullstack-web', label: 'FinTech & Web' },
];

const ProjectArtwork: React.FC<{ id: ProjectItem['id'] }> = ({ id }) => {
  if (id === 'satquery-ai') {
    return (
      <svg viewBox="0 0 380 230" className="project-artwork-svg" aria-hidden="true">
        <rect x="14" y="14" width="352" height="202" rx="6" fill="#090D18" stroke="rgba(6,182,212,0.28)" />
        {/* Orbital Telemetry Grid */}
        <g stroke="rgba(6,182,212,0.12)" strokeWidth="1">
          <line x1="14" y1="65" x2="366" y2="65" />
          <line x1="14" y1="115" x2="366" y2="115" />
          <line x1="14" y1="165" x2="366" y2="165" />
          <line x1="102" y1="14" x2="102" y2="216" />
          <line x1="190" y1="14" x2="190" y2="216" />
          <line x1="278" y1="14" x2="278" y2="216" />
        </g>
        {/* Spectral Contours */}
        <path
          d="M36 162 Q105 92 178 134 T338 78"
          fill="none"
          stroke="#10B981"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M42 184 Q126 138 205 156 T344 118"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
        {/* Target Bounding Box */}
        <rect
          x="134"
          y="58"
          width="112"
          height="88"
          fill="rgba(139,92,246,0.12)"
          stroke="#A855F7"
          strokeWidth="1.4"
        />
        <circle cx="190" cy="102" r="24" fill="none" stroke="#22D3EE" strokeWidth="1.2" />
        <circle cx="190" cy="102" r="3.5" fill="#34D399" />
        <text x="28" y="36" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono">
          NDVI: 0.74 · NDWI: 0.41
        </text>
        <text x="236" y="202" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">
          SECTOR 13.08N 77.59E
        </text>
      </svg>
    );
  }

  if (id === 'graphics-editor-c') {
    return (
      <svg viewBox="0 0 360 200" className="project-artwork-svg" aria-hidden="true">
        <rect x="14" y="14" width="332" height="172" rx="6" fill="#090D18" stroke="rgba(139,92,246,0.3)" />
        {/* Coordinate Axes */}
        <line x1="48" y1="158" x2="320" y2="158" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
        <line x1="48" y1="32" x2="48" y2="158" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
        {/* Midpoint Circle & Bresenham Polygon */}
        <circle cx="136" cy="98" r="42" fill="rgba(6,182,212,0.08)" stroke="#22D3EE" strokeWidth="1.8" />
        <polygon
          points="196,136 244,52 298,128"
          fill="rgba(139,92,246,0.15)"
          stroke="#A855F7"
          strokeWidth="1.8"
        />
        {/* Vertex Control Handles */}
        <rect x="193" y="133" width="6" height="6" fill="#34D399" />
        <rect x="241" y="49" width="6" height="6" fill="#34D399" />
        <rect x="295" y="125" width="6" height="6" fill="#34D399" />
        <text x="60" y="42" fill="#A855F7" fontSize="9.5" fontFamily="JetBrains Mono">
          bresenham_line(x0, y0, x1, y1)
        </text>
      </svg>
    );
  }

  if (id === 'digital-wallet') {
    return (
      <svg viewBox="0 0 360 200" className="project-artwork-svg" aria-hidden="true">
        <rect x="14" y="14" width="332" height="172" rx="6" fill="#090D18" stroke="rgba(16,185,129,0.28)" />
        <rect x="34" y="34" width="142" height="74" rx="5" fill="rgba(139,92,246,0.14)" stroke="#8B5CF6" />
        <text x="48" y="56" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono">
          LEDGER BALANCE
        </text>
        <text x="48" y="84" fill="#F8FAFC" fontSize="18" fontWeight="700" fontFamily="Space Grotesk">
          INR 24,500
        </text>
        {/* Analytics Bars */}
        <rect x="206" y="78" width="22" height="78" rx="2" fill="rgba(6,182,212,0.35)" />
        <rect x="238" y="54" width="22" height="102" rx="2" fill="#22D3EE" />
        <rect x="270" y="92" width="22" height="64" rx="2" fill="#8B5CF6" />
        <rect x="302" y="42" width="22" height="114" rx="2" fill="#10B981" />
        {/* Atomic Status Strip */}
        <line x1="34" y1="136" x2="176" y2="136" stroke="rgba(6,182,212,0.35)" strokeWidth="1" />
        <text x="34" y="156" fill="#34D399" fontSize="9.5" fontFamily="JetBrains Mono">
          SQL ACID COMMIT · OK
        </text>
      </svg>
    );
  }

  if (id === 'skill-extractor') {
    return (
      <svg viewBox="0 0 360 200" className="project-artwork-svg" aria-hidden="true">
        <rect x="14" y="14" width="332" height="172" rx="6" fill="#090D18" stroke="rgba(34,211,238,0.32)" />
        {/* App Top Bar Preview */}
        <rect x="26" y="24" width="308" height="22" rx="4" fill="rgba(15,23,42,0.9)" stroke="rgba(148,163,184,0.16)" />
        <circle cx="38" cy="35" r="3" fill="#22D3EE" />
        <text x="48" y="38.5" fill="#F8FAFC" fontSize="9.5" fontWeight="600" fontFamily="Space Grotesk">
          SkillExtractor 3D
        </text>
        <rect x="256" y="28.5" width="68" height="13" rx="3" fill="rgba(16,185,129,0.18)" stroke="rgba(52,211,153,0.45)" />
        <text x="266" y="38" fill="#34D399" fontSize="8" fontFamily="JetBrains Mono">
          LIVE · VERCEL
        </text>
        {/* 3D Skill Node Constellation */}
        <g stroke="rgba(34,211,238,0.42)" strokeWidth="1.2">
          <line x1="128" y1="112" x2="82" y2="82" />
          <line x1="128" y1="112" x2="76" y2="142" />
          <line x1="128" y1="112" x2="182" y2="86" />
          <line x1="128" y1="112" x2="178" y2="146" />
          <line x1="182" y1="86" x2="178" y2="146" />
        </g>
        <circle cx="128" cy="112" r="28" fill="none" stroke="rgba(168,85,247,0.35)" strokeDasharray="3 3" />
        <circle cx="128" cy="112" r="10" fill="rgba(139,92,246,0.35)" stroke="#A855F7" strokeWidth="1.6" />
        <circle cx="82" cy="82" r="6" fill="rgba(6,182,212,0.3)" stroke="#22D3EE" strokeWidth="1.4" />
        <circle cx="76" cy="142" r="5.5" fill="rgba(16,185,129,0.3)" stroke="#34D399" strokeWidth="1.4" />
        <circle cx="182" cy="86" r="6.5" fill="rgba(6,182,212,0.3)" stroke="#22D3EE" strokeWidth="1.4" />
        <circle cx="178" cy="146" r="5.5" fill="rgba(168,85,247,0.3)" stroke="#A855F7" strokeWidth="1.4" />
        {/* Extracted Skill Panel Preview */}
        <rect x="214" y="56" width="116" height="114" rx="4" fill="rgba(15,23,42,0.85)" stroke="rgba(6,182,212,0.24)" />
        <text x="224" y="73" fill="#22D3EE" fontSize="8" fontFamily="JetBrains Mono">
          EXTRACTED SKILLS
        </text>
        <rect x="224" y="83" width="84" height="12" rx="2" fill="rgba(6,182,212,0.16)" />
        <text x="229" y="92" fill="#E2E8F0" fontSize="7.5" fontFamily="JetBrains Mono">
          React.js · TypeScript
        </text>
        <rect x="224" y="102" width="76" height="12" rx="2" fill="rgba(139,92,246,0.18)" />
        <text x="229" y="111" fill="#E2E8F0" fontSize="7.5" fontFamily="JetBrains Mono">
          Three.js · WebGL
        </text>
        <rect x="224" y="121" width="90" height="12" rx="2" fill="rgba(16,185,129,0.16)" />
        <text x="229" y="130" fill="#E2E8F0" fontSize="7.5" fontFamily="JetBrains Mono">
          Tailwind CSS · Vite
        </text>
        <text x="224" y="156" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono">
          3D Graph Ready
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 200" className="project-artwork-svg" aria-hidden="true">
      <rect x="14" y="14" width="332" height="172" rx="6" fill="#090D18" stroke="rgba(6,182,212,0.28)" />
      {/* Stage Arc */}
      <path d="M98 46 Q180 76 262 46" fill="none" stroke="#EC4899" strokeWidth="2.5" />
      <text x="155" y="40" fill="#F8FAFC" fontSize="9" fontFamily="JetBrains Mono">
        MAIN STAGE
      </text>
      {/* Seating Tiers */}
      <path d="M82 86 Q180 120 278 86" fill="none" stroke="#A855F7" strokeWidth="7" opacity="0.65" />
      <path d="M64 118 Q180 158 296 118" fill="none" stroke="#22D3EE" strokeWidth="7" opacity="0.55" />
      <path d="M48 150 Q180 192 312 150" fill="none" stroke="#10B981" strokeWidth="7" opacity="0.45" />
    </svg>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [placeholderNoticeId, setPlaceholderNoticeId] = useState<string | null>(null);

  const filteredProjects =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);

  return (
    <section id="projects" className="portfolio-section">
      <div className="cockpit-container">
        <div>
          <span className="section-index">03. Selected Engineering Works</span>
          <h2 className="section-heading">
            Systems built across satellite AI, C graphics, FinTech, and web platforms.
          </h2>
          <p className="section-lead">
            Open any project below to explore its system architecture and test an interactive
            simulation directly in the browser.
          </p>
        </div>

        <div className="projects-toolbar">
          <div className="segmented-bar" role="group" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`segmented-btn ${filter === tab.id ? 'is-active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="font-mono-code text-xs text-slate-400">
            0{filteredProjects.length} Active Case Studies
          </span>
        </div>

        <div className="projects-bento-grid">
          {filteredProjects.map((project) => {
            const isFeatured = filter === 'all' && project.featured;
            return (
              <article
                key={project.id}
                className={`project-card ${isFeatured ? 'is-featured' : ''}`}
              >
                <div
                  className="project-visual-viewport"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  aria-label={`Open interactive preview for ${project.title}`}
                >
                  <ProjectArtwork id={project.id} />
                </div>

                <div className="project-body">
                  <div>
                    <div className="project-kicker-row">
                      <span className="project-index-label">
                        {project.index}. {project.categoryLabel}
                      </span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-summary">{project.summary}</p>
                  </div>

                  <div className="project-footer">
                    <div className="meta-inline">
                      {project.techStack.map((tech, idx) => (
                        <React.Fragment key={tech}>
                          <span>{tech}</span>
                          {idx < project.techStack.length - 1 && (
                            <span className="meta-sep" aria-hidden="true">·</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="project-actions-row">
                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-live-demo-btn"
                        >
                          <ExternalLink size={15} aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="project-demo-trigger"
                        >
                          <Layers size={15} aria-hidden="true" />
                          <span>Interactive Demo &amp; Specs</span>
                        </button>
                      )}

                      {project.repoPlaceholder ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPlaceholderNoticeId((prev) =>
                              prev === project.id ? null : project.id
                            )
                          }
                          className="project-repo-placeholder-btn"
                          title="GitHub repository URL placeholder — link will be added soon"
                        >
                          <Github size={15} aria-hidden="true" />
                          <span>GitHub Repository</span>
                        </button>
                      ) : (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-repo-link"
                        >
                          <Github size={15} aria-hidden="true" />
                          <span>Source Repository</span>
                        </a>
                      )}
                    </div>
                    {project.repoPlaceholder && placeholderNoticeId === project.id && (
                      <p className="project-repo-placeholder-note" role="status">
                        Repository URL placeholder — GitHub link will be updated once published.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
