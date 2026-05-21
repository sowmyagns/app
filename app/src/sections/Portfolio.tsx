import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const thumbnails = [
  '/images/portfolio_thumb_01.jpg',
  '/images/portfolio_thumb_02.jpg',
  '/images/portfolio_thumb_03.jpg',
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const thumbs = thumbsRef.current;

    if (!section || !image || !text || !thumbs) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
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
        .fromTo(thumbs.children, 
          { y: '10vh', opacity: 0, scale: 0.96 }, 
          { y: 0, opacity: 1, scale: 1, stagger: 0.02, ease: 'none' }, 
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
        .fromTo(thumbs, 
          { y: 0, opacity: 1 }, 
          { y: '8vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen overflow-hidden z-40 bg-navy"
    >
      <div className="relative w-full h-full flex items-center">
        {/* Left Large Image */}
        <div 
          ref={imageRef}
          className="absolute left-[6vw] top-1/2 -translate-y-1/2 w-[46vw] h-[62vh] rounded-xl overflow-hidden shadow-card"
          style={{ opacity: 0 }}
        >
          <img 
            src="/images/portfolio_main.jpg" 
            alt="Nova Payment Gateway" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-navy/40 to-transparent" />
          
          {/* Project Badge */}
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-cyan/20 backdrop-blur-sm border border-cyan/30">
            <span className="text-cyan text-xs font-mono font-medium">Featured Project</span>
          </div>
        </div>

        {/* Right Text Block */}
        <div 
          ref={textRef}
          className="absolute left-[56vw] top-1/2 -translate-y-1/2 w-[36vw]"
          style={{ opacity: 0 }}
        >
          {/* Micro Label */}
          <span className="font-mono-label text-cyan/70 mb-4 block">
            Portfolio
          </span>

          {/* Headline */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight mb-6">
            Platforms that perform under pressure.
          </h2>

          {/* Body */}
          <p className="text-slate-text text-base md:text-lg leading-relaxed mb-6">
            From fintech workflows to healthtech compliance, we ship systems that stay reliable at scale.
          </p>

          {/* Project Title */}
          <div className="mb-4">
            <h3 className="font-heading text-xl font-semibold text-cyan">
              Nova Payment Gateway
            </h3>
            <div className="flex items-center gap-3 mt-2 text-sm text-slate-text">
              <span>Fintech</span>
              <span className="w-1 h-1 rounded-full bg-slate-text/50" />
              <span>API-First</span>
              <span className="w-1 h-1 rounded-full bg-slate-text/50" />
              <span>2024</span>
            </div>
          </div>

        </div>

        {/* Thumbnail Strip */}
        <div 
          ref={thumbsRef}
          className="absolute left-[56vw] top-[68vh] flex gap-3"
        >
          {thumbnails.map((thumb, index) => (
            <div 
              key={index}
              className="w-[8vw] h-[8vw] max-w-[100px] max-h-[100px] rounded-lg overflow-hidden border border-slate-text/20 hover:border-cyan/40 transition-colors cursor-pointer"
            >
              <img 
                src={thumb} 
                alt={`Project thumbnail ${index + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
