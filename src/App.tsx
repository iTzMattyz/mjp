import { useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AISection from './components/AISection';
import HardwareSection from './components/HardwareSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import PrivacyPage from './components/PrivacyPage';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useLang } from './i18n';

function App() {
  const { t, page } = useLang();
  useScrollReveal();

  // The browser looks for #contact before React has rendered it, so jump again,
  // once the fonts are in and the page has its final height.
  useEffect(() => {
    document.fonts.ready.then(() => {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    });
  }, []);

  return (
    <div className="relative font-sans">
      <div className="aurora" aria-hidden="true" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110]
                   focus:bg-neon-cyan focus:px-4 focus:py-2 focus:font-mono focus:text-sm
                   focus:font-bold focus:uppercase focus:tracking-widest focus:text-void-950"
      >
        {t.meta.skip}
      </a>

      <Navbar />

      <main id="main">
        {page === 'privacy' ? (
          <PrivacyPage />
        ) : (
          <>
            <HeroSection />
            <SkillsSection />
            <ProjectsSection />
            <AISection />
            <HardwareSection />
            <EducationSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer />

      {/* Scanlines, flicker, tracking band and tube vignette over everything. */}
      <div className="crt" aria-hidden="true">
        <div className="crt-band" />
        <div className="crt-noise" />
      </div>
    </div>
  );
}

export default App;
