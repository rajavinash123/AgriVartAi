import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { CropAnalysis } from './components/CropAnalysis';
import { WeatherWidget } from './components/WeatherWidget';
import { SoilMonitoring } from './components/SoilMonitoring';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';

function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onNavigate={scrollToSection} activeSection={activeSection} />
      <main>
        <section id="home">
          <Hero onDemoClick={() => setIsDemoModalOpen(true)} />
        </section>
        <section id="features">
          <Features />
        </section>
        <section id="crop-analysis">
          <CropAnalysis />
        </section>
        <section id="weather">
          <WeatherWidget />
        </section>
        <section id="soil-monitoring">
          <SoilMonitoring />
        </section>
        <section id="services">
          <Services onNavigate={scrollToSection} />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer onNavigate={scrollToSection} />
      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </div>
  );
}

export default App;