import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "GNM turned our legacy stack into a modern platform—on time and under budget.",
    author: "CTO, Finova",
  },
  {
    quote: "Their integration work saved us months of internal effort.",
    author: "VP Engineering, HealthPath",
  },
  {
    quote: "Reliable, transparent, and technically excellent.",
    author: "Director of Product, LogiChain",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;

    if (!section || !header || !cards) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(header, 
        { y: 30, opacity: 0 }, 
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8,
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            end: 'top 40%',
            scrub: true,
          }
        }
      );

      // Cards animation
      gsap.fromTo(cards.children, 
        { y: 50, opacity: 0, scale: 0.99 }, 
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          stagger: 0.1,
          duration: 0.6,
          scrollTrigger: {
            trigger: cards,
            start: 'top 85%',
            end: 'top 45%',
            scrub: true,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full py-20 md:py-28 z-[80] bg-navy"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-[760px] mx-auto mb-16">
          <span className="font-mono-label text-cyan/70 mb-4 block">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white">
            Trusted by teams who ship.
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="relative p-6 md:p-8 rounded-xl bg-navy-light/50 border border-slate-text/10"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 left-6 w-8 h-8 text-cyan/40" />
              
              {/* Quote Text */}
              <p className="text-white text-lg leading-relaxed mb-6 pt-10">
                "{testimonial.quote}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan/20 flex items-center justify-center">
                  <span className="text-cyan font-heading font-semibold text-sm">
                    {testimonial.author.split(',')[0].charAt(0)}
                  </span>
                </div>
                <span className="text-slate-text text-sm">
                  {testimonial.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
