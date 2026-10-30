/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutEducation } from './components/AboutEducation';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import { ProjectItem } from './data/portfolioData';
import { downloadResumePdf } from './utils/resumeGenerator';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeToast, setResumeToast] = useState(false);

  const handleDownloadResume = () => {
    downloadResumePdf();
    setResumeToast(true);
    setTimeout(() => setResumeToast(false), 2800);
  };

  return (
    <div className="obsidian-canvas">
      <Navbar onDownloadResume={handleDownloadResume} />

      <main>
        <Hero onDownloadResume={handleDownloadResume} />
        <AboutEducation />
        <Skills onSelectProject={(project) => setSelectedProject(project)} />
        <Projects onSelectProject={(project) => setSelectedProject(project)} />
        <Credentials />
        <Contact onDownloadResume={handleDownloadResume} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {resumeToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-80 flex items-center gap-2.5 px-4 py-3 bg-slate-900/95 border border-emerald-400/50 rounded-md shadow-2xl text-slate-50 font-mono-code text-xs"
        >
          <CheckCircle2 size={16} className="text-emerald-400" aria-hidden="true" />
          <span>Downloading Megha_Angadi_Resume.pdf</span>
        </div>
      )}
    </div>
  );
}
