import { useState, useEffect } from 'react';
import VideoBackground from './components/VideoBackground';
import ParticleField from './components/ParticleField';
import CustomCursor from './components/CustomCursor';
import IntroPortal from './components/IntroPortal';
import Nav from './components/Nav';
import HeroSection from './sections/HeroSection';
import ServicesSection from './sections/ServicesSection';
import PortfolioSection from './sections/PortfolioSection';
import WhyChooseUsSection from './sections/WhyChooseUsSection';
import PricingSection from './sections/PricingSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';
import { useSmoothScroll } from './hooks/useSmoothScroll';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    document.body.style.overflow = introDone ? '' : 'hidden';
  }, [introDone]);

  return (
    <>
      <IntroPortal onDone={() => setIntroDone(true)} />
      <CustomCursor />
      <ParticleField />
      <div className="noise-overlay" />
      <Nav onNav={scrollToSection} />
      <VideoBackground />
      <main className="relative z-10">
        <HeroSection onNav={scrollToSection} />
        <ServicesSection />
        <PortfolioSection />
        <WhyChooseUsSection />
        <PricingSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
