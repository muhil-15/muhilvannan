import { useEffect, useMemo, useState } from 'react';
import { projects } from './data/projects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandTicker } from './components/BrandTicker';
import { About } from './components/About';
import { Interests } from './components/Interests';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Leadership } from './components/Leadership';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { Beyond } from './components/Beyond';
import { Contact } from './components/Contact';
import { ProjectModal } from './components/ProjectModal';
import { ResumeNoticeModal } from './components/ResumeNoticeModal';

const PROJECT_HASH_PREFIX = '#project/';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [showResumeNotice, setShowResumeNotice] = useState(false);

  // Support shareable deep links such as `#project/boat-beyond-the-bass`
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith(PROJECT_HASH_PREFIX)) {
        const candidateId = hash.slice(PROJECT_HASH_PREFIX.length);
        const match = projects.find((item) => item.id === candidateId);
        setSelectedProjectId(match ? match.id : null);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    window.history.replaceState(null, '', `${PROJECT_HASH_PREFIX}${projectId}`);
  };

  const closeProject = () => {
    setSelectedProjectId(null);
    if (window.location.hash.startsWith(PROJECT_HASH_PREFIX)) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const selectedProject = useMemo(
    () => projects.find((item) => item.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const navigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % projects.length
        : (currentIndex - 1 + projects.length) % projects.length;
    openProject(projects[nextIndex].id);
  };

  return (
    <div className="min-h-screen bg-charcoal-900 text-paper-100">
      <Navbar />

      <main>
        <Hero />
        <BrandTicker />
        <About />
        <Interests onOpenProject={openProject} />
        <Projects onOpenProject={openProject} />
        <Achievements />
        <Leadership />
        <Certifications />
        <Education />
        <Beyond />
        <Contact onResumeUnavailable={() => setShowResumeNotice(true)} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={closeProject}
        onPrev={() => navigateProject('prev')}
        onNext={() => navigateProject('next')}
      />

      <ResumeNoticeModal
        isOpen={showResumeNotice}
        onClose={() => setShowResumeNotice(false)}
      />
    </div>
  );
}
