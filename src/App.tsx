import { useState } from 'react';
import LiquidBackground from './components/LiquidBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EngineeringDomains from './components/EngineeringDomains';
import ProjectSlider from './components/ProjectSlider';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      {/* Dynamic Liquid Lighting & Technical Grid Overlay */}
      <LiquidBackground />

      {/* Floating Glass Navigation */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Bespoke Engineering Experience */}
      <main className="main-content">
        <Hero
          onExploreProjects={() => handleNavigate('projects')}
          onAboutMe={() => handleNavigate('about')}
        />
        <EngineeringDomains onSelectDomain={() => handleNavigate('projects')} />
        <ProjectSlider onSelectProject={() => handleNavigate('about')} />
      </main>

      {/* Technical Engineering Editorial Footer */}
      <Footer />
    </div>
  );
}
