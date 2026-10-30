import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SKILLS_DATA, PROJECTS_DATA, ProjectItem } from '../data/portfolioData';
import './Skills.css';

interface SkillsProps {
  onSelectProject: (project: ProjectItem) => void;
}

type SkillFilter = 'all' | 'languages' | 'frontend' | 'data-devops';

const FILTER_OPTIONS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Technologies' },
  { id: 'languages', label: 'C & Python' },
  { id: 'frontend', label: 'Frontend & Web' },
  { id: 'data-devops', label: 'SQL, Git & GitHub' },
];

export const Skills: React.FC<SkillsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS_DATA[0].id);

  const visibleSkills =
    filter === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === filter);

  const activeSkill =
    visibleSkills.find((s) => s.id === selectedSkillId) ||
    visibleSkills[0] ||
    SKILLS_DATA[0];

  const linkedProjects = PROJECTS_DATA.filter((proj) =>
    activeSkill.linkedProjectIds.includes(proj.id)
  );

  return (
    <section id="skills" className="portfolio-section">
      <div className="cockpit-container">
        <div>
          <span className="section-index">02. Technical Arsenal</span>
          <h2 className="section-heading">
            Core languages, modern web technologies, and relational tooling.
          </h2>
          <p className="section-lead">
            Select any technology below to inspect how I apply it across systems programming, AI
            intelligence, and full-stack web applications.
          </p>
        </div>

        <div className="skills-toolbar">
          <div className="segmented-bar" role="group" aria-label="Filter technical skills">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setFilter(opt.id);
                  const nextList =
                    opt.id === 'all'
                      ? SKILLS_DATA
                      : SKILLS_DATA.filter((s) => s.category === opt.id);
                  if (nextList.length > 0 && !nextList.some((s) => s.id === selectedSkillId)) {
                    setSelectedSkillId(nextList[0].id);
                  }
                }}
                className={`segmented-btn ${filter === opt.id ? 'is-active' : ''}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <span className="skills-count-readout tabular-nums">
            Showing 0{visibleSkills.length} of 0{SKILLS_DATA.length} Technologies
          </span>
        </div>

        <div className="skills-workspace">
          {/* Interactive Skill Grid */}
          <div className="skills-cards-grid">
            {visibleSkills.map((skill, idx) => {
              const isSelected = activeSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  className={`skill-tile ${isSelected ? 'is-selected' : ''}`}
                >
                  <div className="skill-tile-top">
                    <span className="skill-tile-index">0{idx + 1}</span>
                    <span className="skill-tile-cat">{skill.categoryLabel}</span>
                  </div>
                  <div>
                    <h3 className="skill-tile-name">{skill.name}</h3>
                    <p className="skill-tile-prof">{skill.proficiencyLabel}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Skill Deep-Dive Inspector */}
          <aside className="glass-panel skill-inspector" aria-live="polite">
            <div className="skill-inspector-kicker">Applied Capability Profile</div>
            <h3 className="skill-inspector-title">{activeSkill.name}</h3>
            <p className="skill-inspector-sub">
              {activeSkill.categoryLabel} · {activeSkill.proficiencyLabel}
            </p>
            <p className="skill-inspector-summary">{activeSkill.summary}</p>

            <div className="skill-cap-section">
              <p className="skill-cap-heading">Engineering Capabilities</p>
              <div className="meta-inline">
                {activeSkill.keyCapabilities.map((cap, idx) => (
                  <React.Fragment key={cap}>
                    <span>{cap}</span>
                    {idx < activeSkill.keyCapabilities.length - 1 && (
                      <span className="meta-sep" aria-hidden="true">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="skill-linked-projects">
              <p className="skill-cap-heading">
                Applied In Projects ({linkedProjects.length})
              </p>
              {linkedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  className="skill-project-jump"
                >
                  <span>{proj.title}</span>
                  <ArrowUpRight size={15} color="#22d3ee" aria-hidden="true" />
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
