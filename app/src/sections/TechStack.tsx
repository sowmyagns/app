import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const techCategories = [
  {
    name: 'Languages',
    items: ['TypeScript', 'Python', 'Go', 'C#'],
  },
  {
    name: 'Frontend',
    items: ['React', 'Next.js', 'React Native'],
  },
  {
    name: 'Cloud',
    items: ['AWS', 'Azure', 'GCP'],
  },
  {
    name: 'Data',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'BigQuery'],
  },
  {
    name: 'DevOps',
    items: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
  },
];

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const grid = gridRef.current;

    if (!section || !header || !grid) return;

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

      // Grid animation
      gsap.fromTo(grid.children, 
        { y: 40, opacity: 0, scale: 0.98 }, 
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          stagger: 0.08,
          duration: 0.6,
          scrollTrigger: {
            trigger: grid,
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
      className="relative w-full py-20 md:py-28 z-[60] bg-navy"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-[720px] mx-auto mb-16">
          <span className="font-mono-label text-cyan/70 mb-4 block">
            Tech Stack
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-6">
            Modern, proven, and interoperable.
          </h2>
          <p className="text-slate-text text-base md:text-lg">
            We choose tools that fit your constraints—and scale with your ambitions.
          </p>
        </div>

        {/* Tech Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {techCategories.map((category, index) => (
            <div 
              key={index}
              className="group p-6 rounded-xl bg-navy-light/50 border border-slate-text/10 hover:border-cyan/30 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Category Name */}
              <h3 className="font-heading text-sm font-mono uppercase tracking-wider text-cyan/70 mb-4">
                {category.name}
              </h3>
              
              {/* Items */}
              <div className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <div 
                    key={itemIndex}
                    className="text-white text-sm font-medium py-1.5 px-3 rounded-md bg-navy/50 border border-slate-text/5"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
