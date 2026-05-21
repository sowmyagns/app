import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, PenTool, Code, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Search,
    title: 'Discovery',
    description: 'Requirements, stakeholders, and success metrics.',
  },
  {
    icon: PenTool,
    title: 'Design',
    description: 'Architecture, UX, and a delivery roadmap.',
  },
  {
    icon: Code,
    title: 'Development',
    description: 'Iterative builds with continuous testing.',
  },
  {
    icon: Rocket,
    title: 'Deployment',
    description: 'Production readiness, monitoring, and support.',
  },
];

const processFlow = ['Discover', 'Design', 'Build', 'Deploy'];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const stepsEl = stepsRef.current;
    const diagram = diagramRef.current;

    if (!section || !headline || !stepsEl || !diagram) return;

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
        .fromTo(headline, 
          { x: '-55vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0
        )
        .fromTo(stepsEl.children, 
          { x: '40vw', opacity: 0 }, 
          { x: 0, opacity: 1, stagger: 0.02, ease: 'none' }, 
          0.05
        )
        .fromTo(diagram, 
          { y: '40vh', opacity: 0, scale: 0.92 }, 
          { y: 0, opacity: 1, scale: 1, ease: 'none' }, 
          0.1
        );

      // SETTLE (30% - 70%): Hold position

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(headline, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(stepsEl.children, 
          { x: 0, opacity: 1 }, 
          { x: '18vw', opacity: 0, stagger: 0.01, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(diagram, 
          { y: 0, opacity: 1 }, 
          { y: '18vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen overflow-hidden z-50 bg-navy"
    >
      <div className="relative w-full h-full">
        {/* Top-left Headline Block */}
        <div 
          ref={headlineRef}
          className="absolute left-[8vw] top-[14vh] w-[44vw]"
          style={{ opacity: 0 }}
        >
          <span className="font-mono-label text-cyan/70 mb-4 block">
            Process
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight mb-4">
            A delivery system designed to reduce risk.
          </h2>
          <p className="text-slate-text text-base md:text-lg">
            Clear phases. Transparent progress. No surprises.
          </p>
        </div>

        {/* Right-side Step List */}
        <div 
          ref={stepsRef}
          className="absolute left-[58vw] top-[18vh] w-[34vw] space-y-6"
        >
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-4">
              {/* Step Number */}
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
                <step.icon className="w-5 h-5 text-cyan" />
              </div>
              
              {/* Step Content */}
              <div>
                <h3 className="font-heading text-lg font-semibold text-white mb-1">
                  {step.title}
                </h3>
                <p className="text-slate-text text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Process Diagram */}
        <div 
          ref={diagramRef}
          className="absolute left-1/2 top-[62vh] -translate-x-1/2 w-[72vw]"
          style={{ opacity: 0 }}
        >
          <div className="flex items-center justify-between">
            {processFlow.map((step, index) => (
              <div key={index} className="flex items-center">
                {/* Node */}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-navy-light border-2 border-cyan/30 flex items-center justify-center relative">
                    <span className="font-heading text-lg md:text-xl font-bold text-cyan">
                      {index + 1}
                    </span>
                    {/* Glow */}
                    <div className="absolute inset-0 rounded-full bg-cyan/10 blur-xl" />
                  </div>
                  <span className="mt-3 text-sm md:text-base text-white font-medium">
                    {step}
                  </span>
                </div>
                
                {/* Connector */}
                {index < processFlow.length - 1 && (
                  <div className="w-[8vw] md:w-[12vw] h-px bg-gradient-to-r from-cyan/50 to-cyan/20 mx-4 md:mx-8" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
