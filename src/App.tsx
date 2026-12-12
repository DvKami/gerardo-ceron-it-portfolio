import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { CvModal } from './components/CvModal';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { WriteupModal } from './components/WriteupModal';
import { WriteupsSection } from './components/WriteupsSection';
import {
  DEFAULT_PROFILE,
  SecurityProject,
  StudyNote,
} from './data/portfolioData';

const THEME_STORAGE_KEY = 'cyber_portfolio_theme_v1';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light') return false;
    } catch {
      // Ignore storage errors
    }
    return true;
  });

  const [selectedProject, setSelectedProject] = useState<SecurityProject | null>(null);
  const [selectedWriteup, setSelectedWriteup] = useState<StudyNote | null>(null);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#090A0D] dark:text-zinc-100">
      <div className={cvOpen ? 'print:hidden' : ''}>
        <Navbar studentName={DEFAULT_PROFILE.name} onContactClick={scrollToContact} />

        <main>
          <Hero profile={DEFAULT_PROFILE} onOpenCv={() => setCvOpen(true)} />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <WriteupsSection onSelectWriteup={setSelectedWriteup} />
          <CredentialsSection />
        </main>

        <ContactSection
          profile={DEFAULT_PROFILE}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <WriteupModal
        writeup={selectedWriteup}
        onClose={() => setSelectedWriteup(null)}
      />

      <CvModal
        open={cvOpen}
        profile={DEFAULT_PROFILE}
        onClose={() => setCvOpen(false)}
      />
    </div>
  );
}
