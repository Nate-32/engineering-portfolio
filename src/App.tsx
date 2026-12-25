import { useCallback, useEffect, useState } from 'react';
import LiquidBackground from './components/LiquidBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import EngineeringDomains from './components/EngineeringDomains';
import ProjectsSection from './components/ProjectsSection';
import TechStack from './components/TechStack';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CinematicIntro from './components/CinematicIntro';
import type { DomainId } from './data/portfolioData';
import './App.css';

const OBSERVED_SECTIONS = ['home', 'about', 'domains', 'projects', 'contact'];
const INTRO_STORAGE_KEY = 'np_aventador_intro_seen_v1';

function shouldPlayIntroInitially(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('intro') === '1') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState('vikrant');
  const [activeDomainFilter, setActiveDomainFilter] = useState<DomainId | 'all'>('all');

  const [showIntro, setShowIntro] = useState<boolean>(shouldPlayIntroInitially);
  const [introSound, setIntroSound] = useState(false);
  const [revealState, setRevealState] = useState<'holding' | 'revealed'>(() =>
    shouldPlayIntroInitially() ? 'holding' : 'revealed'
  );

  const handleRevealStart = useCallback(() => {
    setRevealState('revealed');
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setRevealState('revealed');
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroSound(true);
    setRevealState('holding');
    setShowIntro(true);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDomain = (domainId: DomainId, linkedProjectId: string) => {
    setSelectedProjectId(linkedProjectId);
    if (domainId === 'underwater') {
      setActiveDomainFilter('underwater');
    } else if (domainId === 'embedded') {
      setActiveDomainFilter('embedded');
    } else if (domainId === 'uav' || domainId === 'simulation') {
      setActiveDomainFilter('simulation');
    } else {
      setActiveDomainFilter('all');
    }
    handleNavigate('projects');
  };

  const handleInspectVikrant = () => {
    setActiveDomainFilter('all');
    setSelectedProjectId('vikrant');
    handleNavigate('projects');
  };

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`app-container ${revealState === 'holding' ? 'intro-holding' : 'intro-revealed'}`}>
      <LiquidBackground />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onReplayIntro={handleReplayIntro}
      />

      <main className="main-content">
        <Hero
          onExploreProjects={() => handleNavigate('projects')}
          onGetInTouch={() => handleNavigate('contact')}
          onInspectVikrant={handleInspectVikrant}
        />
        <About />
        <EngineeringDomains onSelectDomain={handleSelectDomain} />
        <ProjectsSection
          selectedProjectId={selectedProjectId}
          activeDomainFilter={activeDomainFilter}
          onSelectProject={setSelectedProjectId}
          onChangeDomainFilter={setActiveDomainFilter}
        />
        <TechStack />
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} onReplayIntro={handleReplayIntro} />

      {showIntro && (
        <CinematicIntro
          onRevealStart={handleRevealStart}
          onComplete={handleIntroComplete}
          startWithSound={introSound}
        />
      )}
    </div>
  );
}
