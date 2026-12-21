import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { TRANSLATIONS } from './data/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { NewSmartAgentSection } from './components/NewSmartAgentSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsVideoSection } from './components/ProjectsVideoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function PortfolioShell() {
  const { lang } = useLanguage();
  const skipLabel = TRANSLATIONS[lang].skipToContent;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111317]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#E11D24] focus:text-white focus:rounded-full focus:text-sm focus:font-semibold"
      >
        {skipLabel}
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <SkillsSection />
        <AboutSection />
        <NewSmartAgentSection />
        <ProjectsVideoSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
