import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Cpu, Shield, Headphones } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const roles = [
  { icon: Users, title: 'Product & Strategy' },
  { icon: Cpu, title: 'Platform Engineering' },
  { icon: Shield, title: 'Quality & Security' },
  { icon: Headphones, title: 'Delivery & Support' },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const rolesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const rolesEl = rolesRef.current;

    if (!section || !image || !text || !rolesEl) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(image, 
          { x: '-60vw', opacity: 0, scale: 0.92 }, 
          { x: 0, opacity: 1, scale: 1, ease: 'none' }, 
          0
        )
        .fromTo(text, 
          { x: '60vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(rolesEl.children, 
          { y: 18, opacity: 0 }, 
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' }, 
          0.1
        );

      // SETTLE (30% - 70%): Hold position

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(image, 
          { x: 0, opacity: 1 }, 
          { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(text, 
          { x: 0, opacity: 1 }, 
          { x: '18vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(rolesEl, 
          { opacity: 1 }, 
          { opacity: 0, ease: 'power2.in' }, 
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen overflow-hidden z-[70] bg-navy-light"
    >
      <div className="relative w-full h-full flex items-center">
        {/* Left Team Photo Card */}
        <div 
          ref={imageRef}
          className="absolute left-[8vw] top-1/2 -translate-y-1/2 w-[40vw] h-[56vh] rounded-xl overflow-hidden shadow-card border border-cyan/10"
          style={{ opacity: 0 }}
        >
          <img 
            src="/images/team_photo.jpg" 
            alt="GNS Team" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
        </div>

        {/* Right Headline + List */}
        <div 
          ref={textRef}
          className="absolute left-[54vw] top-1/2 -translate-y-1/2 w-[38vw]"
          style={{ opacity: 0 }}
        >
          {/* Micro Label */}
          <span className="font-mono-label text-cyan/70 mb-4 block">
            Team
          </span>

          {/* Headline */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight mb-6">
            Builders, thinkers, and operators.
          </h2>

          {/* Body */}
          <p className="text-slate-text text-base md:text-lg leading-relaxed mb-8">
            A senior-led team with deep experience across product, platform, and enterprise delivery.
          </p>

          {/* Roles List */}
          <div ref={rolesRef} className="space-y-4 mb-8">
            {roles.map((role, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 text-white"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan/10 flex items-center justify-center">
                  <role.icon className="w-4 h-4 text-cyan" />
                </div>
                <span className="font-medium">{role.title}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <Button 
            variant="outline" 
            className="border-cyan/30 text-cyan hover:bg-cyan/10 px-6 py-5 rounded-lg"
          >
            See Open Roles
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
