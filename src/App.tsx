import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { CvModal } from './components/CvModal';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProfileEditorModal } from './components/ProfileEditorModal';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { WriteupModal } from './components/WriteupModal';
import { WriteupsSection } from './components/WriteupsSection';
import {
  DEFAULT_PROFILE,
  SecurityProject,
  StudentProfile,
  StudyNote,
} from './data/portfolioData';

const PROFILE_STORAGE_KEY = 'cyber_portfolio_profile_v4';
const THEME_STORAGE_KEY = 'cyber_portfolio_theme_v1';

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROFILE, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PROFILE;
  });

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
  const [editorOpen, setEditorOpen] = useState(false);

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

  const handleSaveProfile = (updated: StudentProfile) => {
    setProfile(updated);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#090A0D] dark:text-zinc-100">
      <div className={cvOpen ? 'print:hidden' : ''}>
        <Navbar studentName={profile.name} onContactClick={scrollToContact} />

        <main>
          <Hero profile={profile} onOpenCv={() => setCvOpen(true)} />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <WriteupsSection onSelectWriteup={setSelectedWriteup} />
          <CredentialsSection />
        </main>

        <ContactSection
          profile={profile}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenEditor={() => setEditorOpen(true)}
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
        profile={profile}
        onClose={() => setCvOpen(false)}
      />

      <ProfileEditorModal
        open={editorOpen}
        profile={profile}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
        onClose={() => setEditorOpen(false)}
      />
    </div>
  );
}
