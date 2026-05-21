import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bracketTopRef = useRef<SVGSVGElement>(null);
  const bracketBottomRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const bg = bgRef.current;
    const bracketTop = bracketTopRef.current;
    const bracketBottom = bracketBottomRef.current;

    if (!section || !headline || !subheadline || !cta || !bg || !bracketTop || !bracketBottom) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline();
      
      loadTl
        .fromTo(bg, 
          { opacity: 0, scale: 1.06 }, 
          { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }
        )
        .fromTo(headline.querySelectorAll('.word'), 
          { y: 24, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: 'power2.out' }, 
          '-=0.8'
        )
        .fromTo(subheadline, 
          { y: 16, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, 
          '-=0.5'
        )
        .fromTo(cta.children, 
          { y: 14, opacity: 0, scale: 0.98 }, 
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, 
          '-=0.4'
        )
        .fromTo([bracketTop, bracketBottom], 
          { strokeDashoffset: 200 }, 
          { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' }, 
          '-=0.6'
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back
            gsap.set([headline, subheadline, cta], { opacity: 1, y: 0 });
            gsap.set([bracketTop, bracketBottom], { opacity: 0.55, scale: 1 });
            gsap.set(bg, { opacity: 1, scale: 1 });
          }
        }
      });

      // SETTLE phase (0% - 70%): Hold position
      // EXIT phase (70% - 100%): Elements exit
      scrollTl
        .fromTo(headline, 
          { y: 0, opacity: 1 }, 
          { y: '-18vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(subheadline, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.72
        )
        .fromTo(cta, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.74
        )
        .fromTo([bracketTop, bracketBottom], 
          { scale: 1, opacity: 0.55 }, 
          { scale: 1.08, opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(bg, 
          { scale: 1, opacity: 1 }, 
          { scale: 1.08, opacity: 0.85, ease: 'power2.in' }, 
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen overflow-hidden z-10"
    >
      {/* Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img 
          src="/images/hero_bg.jpg" 
          alt="Tech background" 
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute inset-0"
          style={{ 
            background: 'linear-gradient(180deg, rgba(11,15,25,0.25) 0%, rgba(11,15,25,0.75) 100%)' 
          }}
        />
      </div>

      {/* Corner Brackets */}
      <svg 
        ref={bracketTopRef}
        className="absolute left-[6vw] top-[10vh] w-[12vw] h-[12vw] pointer-events-none"
        viewBox="0 0 100 100"
        fill="none"
        style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
      >
        <path 
          d="M0 100 L0 0 L100 0" 
          stroke="rgba(34,211,238,0.55)" 
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
      
      <svg 
        ref={bracketBottomRef}
        className="absolute right-[6vw] bottom-[10vh] w-[12vw] h-[12vw] pointer-events-none"
        viewBox="0 0 100 100"
        fill="none"
        style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
      >
        <path 
          d="M100 0 L100 100 L0 100" 
          stroke="rgba(34,211,238,0.55)" 
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        {/* Headline */}
        <h1 
          ref={headlineRef}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white text-center tracking-tight"
          style={{ letterSpacing: '-0.02em' }}
        >
          <span className="word inline-block">Innovate.</span>{' '}
          <span className="word inline-block">Integrate.</span>{' '}
          <span className="word inline-block text-cyan">Elevate.</span>
        </h1>

        {/* Subheadline */}
        <p 
          ref={subheadlineRef}
          className="mt-6 md:mt-8 text-lg md:text-xl text-slate-text text-center max-w-[720px] px-4"
          style={{ opacity: 0 }}
        >
          GNS Software builds secure, scalable products—designed for performance, built for growth.
        </p>

        {/* CTAs */}
        <div 
          ref={ctaRef}
          className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4"
          style={{ opacity: 0 }}
        >
          <Button 
            size="lg" 
            className="bg-cyan hover:bg-cyan-dark text-navy font-semibold px-8 py-6 text-base rounded-lg transition-all hover:shadow-glow"
            onClick={() => scrollToSection('#services')}
          >
            Explore Services
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-slate-text/30 text-white hover:bg-white/5 px-8 py-6 text-base rounded-lg"
            onClick={() => scrollToSection('#portfolio')}
          >
            View Our Work
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-text/60">
        <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}
