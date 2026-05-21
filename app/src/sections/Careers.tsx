import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Careers() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const image = imageRef.current;

    if (!section || !text || !image) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(text, 
          { x: '-55vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(image, 
          { x: '60vw', opacity: 0, scale: 0.92 }, 
          { x: 0, opacity: 1, scale: 1, ease: 'none' }, 
          0
        );

      // SETTLE (30% - 70%): Hold position

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(text, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(image, 
          { x: 0, opacity: 1 }, 
          { x: '18vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen overflow-hidden z-[90] bg-navy-light"
    >
      <div className="relative w-full h-full flex items-center">
        {/* Left Text Block */}
        <div 
          ref={textRef}
          className="absolute left-[8vw] top-1/2 -translate-y-1/2 w-[40vw]"
          style={{ opacity: 0 }}
        >
          {/* Micro Label */}
          <span className="font-mono-label text-cyan/70 mb-4 block">
            Careers
          </span>

          {/* Headline */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight mb-6">
            Build what's next—with us.
          </h2>

          {/* Body */}
          <p className="text-slate-text text-base md:text-lg leading-relaxed mb-8">
            We're always looking for engineers, designers, and operators who care about craft.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              className="bg-cyan hover:bg-cyan-dark text-navy font-semibold px-6 py-5 rounded-lg"
            >
              View Open Roles
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              className="border-slate-text/30 text-white hover:bg-white/5 px-6 py-5 rounded-lg"
            >
              <Users className="mr-2 w-4 h-4" />
              Meet the Team
            </Button>
          </div>
        </div>

        {/* Right Large Image Card */}
        <div 
          ref={imageRef}
          className="absolute right-[6vw] top-1/2 -translate-y-1/2 w-[44vw] h-[60vh] rounded-xl overflow-hidden shadow-card border border-cyan/10"
          style={{ opacity: 0 }}
        >
          <img 
            src="/images/careers_image.jpg" 
            alt="Join GNS" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          
          {/* Floating Badge */}
          <div className="absolute bottom-6 left-6 px-4 py-2 rounded-lg bg-navy/80 backdrop-blur-sm border border-cyan/20">
            <span className="text-cyan text-sm font-mono">Now Hiring: Senior Engineers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
