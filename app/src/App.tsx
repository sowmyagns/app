import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Portfolio from './sections/Portfolio';
import Process from './sections/Process';
import TechStack from './sections/TechStack';
import Team from './sections/Team';
import Testimonials from './sections/Testimonials';
import Careers from './sections/Careers';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import WhatsAppWidget from '@/components/WhatsAppWidget';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with small buffer)
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            
            if (!inPinned) return value; // Flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-navy">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative">
        <section id="hero" className="scroll-mt-24">
          <Hero />
        </section>
        
        <section id="about" className="scroll-mt-24">
          <About />
        </section>
        
        <section id="services" className="scroll-mt-24">
          <Services />
        </section>
        
        <section id="portfolio" className="scroll-mt-24">
          <Portfolio />
        </section>
        
        <section id="process" className="scroll-mt-24">
          <Process />
        </section>
        
        <section id="techstack" className="scroll-mt-24">
          <TechStack />
        </section>
        
        <section id="team" className="scroll-mt-24">
          <Team />
        </section>
        
        <section id="testimonials" className="scroll-mt-24">
          <Testimonials />
        </section>
        
        <section id="careers" className="scroll-mt-24">
          <Careers />
        </section>
        
        <section id="contact" className="scroll-mt-24">
          <Contact />
        </section>
      </main>
      
      {/* Footer */}
      <Footer />
      <ChatbotWidget />
      <WhatsAppWidget />
    </div>
  );
}

export default App;
