import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const works = [
  {
    title: 'E-commerce Platform',
    category: 'Web Development',
    description: 'A comprehensive e-commerce solution with advanced features for small and medium businesses.',
    tags: ['React', 'Node.js', 'MongoDB'],
    image: '/images/ecommerce_ourwork.jpg',
  },
  {
    title: 'Mobile Banking App',
    category: 'Mobile App Development',
    description: 'Secure and user-friendly mobile banking application with real-time transaction capabilities.',
    tags: ['React Native', 'Firebase', 'AWS'],
    image: '/images/mobile_ourwork.jpg',
  },
  {
    title: 'HR Management System',
    category: 'Software Solutions',
    description: 'Complete HRMS solution streamlining employee management, payroll, and performance tracking.',
    tags: ['Angular', 'Python', 'PostgreSQL'],
    image: '/images/hr_ourwork.jpg',
  },
  {
    title: 'Healthcare Analytics Dashboard',
    category: 'Data Analytics',
    description: 'Advanced analytics platform providing insights for healthcare providers and administrators.',
    tags: ['Vue.js', 'Python', 'Tableau'],
    image: '/images/health_ourwork.jpg',
  },
  {
    title: 'Educational Management System',
    category: 'Software Solutions',
    description: 'Comprehensive platform for schools and universities to manage students, courses, and administration.',
    tags: ['Laravel', 'MySQL', 'Vue.js'],
    image: '/images/education_ourwork.jpg',
  },
  {
    title: 'Cloud Migration Project',
    category: 'Cloud Services',
    description: 'Successful migration of legacy systems to cloud infrastructure, improving scalability and performance.',
    tags: ['AWS', 'Docker', 'Kubernetes'],
    image: '/images/cloud_ourwork.jpg',
  },
];

const caseStudies = [
  {
    title: 'Global Finance Corp',
    industry: 'Financial Services',
    icon: '💹',
    challenge: 'Legacy system causing operational inefficiencies and high maintenance costs.',
    solution: 'Developed a modern cloud-based platform with microservices architecture.',
    results: ['50% reduction in operational costs', '80% improvement in system performance', 'Real-time data processing capabilities'],
    image: '/images/global_casestudies.jpg',
  },
  {
    title: 'EduTech Solutions',
    industry: 'Education',
    icon: '🎓',
    challenge: 'Need for a scalable learning management system for growing student base.',
    solution: 'Built a comprehensive LMS with AI-powered personalized learning paths.',
    results: ['300% increase in student engagement', 'Streamlined administrative processes', 'Enhanced learning outcomes'],
    image: '/images/edu_casestudies.jpg',
  },
  {
    title: 'HealthCare Plus',
    industry: 'Healthcare',
    icon: '🏥',
    challenge: 'Patient data management and appointment scheduling inefficiencies.',
    solution: 'Integrated healthcare management system with telemedicine capabilities.',
    results: ['60% reduction in appointment wait times', 'Improved patient satisfaction scores', 'Digital transformation success'],
    image: '/images/health_casestudies.jpg',
  },
];

const leaders = [
  {
    name: 'Mr. Navya',
    role: 'President',
    bio: "Navya founded GNS Software in 2025 and leads the India operations. Prior to GNS Software, Vishal worked at Clipper Windpower Inc. for more than 10 years. He has a Master's in Mechanical Engineering and is currently responsible for all Engineering Projects and their delivery.",
  },
  {
    name: 'Mr. Sateesh',
    role: 'CEO',
    bio: "Sateesh Leads the India operations. He has 5+ years of industry experience spanning Embedded Systems, IT and IoT in diverse domains. He has worked at and enterprise applications. He has worked at Texas Instruments, Command Systems and Wipro. He is a well qualified embedded programmer and systtems design enginner.",
  },
];

const stats = [
  { value: '50+', label: 'Projects delivered' },
  { value: '10+', label: 'Industries served' },
  { value: '100%', label: 'Client-focused delivery' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const aboutSecondaryRef = useRef<HTMLDivElement>(null);
  const filteredWorks = works;

  useEffect(() => {
    const section = sectionRef.current;
    const textBlock = textBlockRef.current;
    const image = imageRef.current;
    const divider = dividerRef.current;
    const statsEl = statsRef.current;

    if (!section || !textBlock || !image || !divider || !statsEl) return;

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

      scrollTl
        .fromTo(textBlock,
          { x: '-55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(image,
          { x: '55vw', opacity: 0, scale: 0.92 },
          { x: 0, opacity: 1, scale: 1, ease: 'none' },
          0
        )
        .fromTo(divider,
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, ease: 'none' },
          0.05
        )
        .fromTo(statsEl.children,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.1
        )
        .fromTo(textBlock,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(image,
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(divider,
          { scaleY: 1, opacity: 1 },
          { scaleY: 0, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(statsEl,
          { opacity: 1 },
          { opacity: 0, ease: 'power2.in' },
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const container = aboutSecondaryRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const targets = container.querySelectorAll('.about-animate');
      targets.forEach((target) => {
        gsap.fromTo(
          target,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: target,
              start: 'top 85%',
              end: 'top 60%',
              scrub: false,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative w-full h-screen overflow-hidden z-20 bg-navy"
      >
        <div className="relative w-full h-full flex items-center">
          <div
            ref={textBlockRef}
            className="absolute left-[8vw] top-1/2 -translate-y-1/2 w-[42vw] max-w-[640px]"
            style={{ opacity: 0 }}
          >
            <span className="font-mono-label text-cyan/70 mb-4 block">
              Our Stories
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight mb-6">
              WELCOME TO GNS SOFTWARE
            </h2>

            <p className="text-slate-text text-base md:text-lg leading-relaxed mb-4">
              GNS Software, a pioneering leader in the software industry, delivers an extensive range of innovative services designed to empower businesses and drive growth. Specializing in software solutions, web design, digital marketing, corporate training, and HRMS applications, GNS Software has emerged as a trusted partner for clients across the globe.
            </p>
            <p className="text-slate-text text-base md:text-lg leading-relaxed mb-4">
              What began as a humble startup fueled by vision and passion has transformed into a global enterprise, boasting a diverse client portfolio that reflects its innovation, expertise, and commitment to excellence. GNS Software's success is built on a foundation of cutting-edge technology, industry best practices, and an unwavering dedication to exceeding customer expectations.
            </p>
            <p className="text-slate-text text-base md:text-lg leading-relaxed mb-8">
              GNS Software has cemented its position as a market leader and a catalyst for success in various sectors. With a commitment to empowering clients and fostering long-term partnerships, GNS Software continues to redefine possibilities and set new benchmarks in the technology industry.
            </p>

            <div className="grid gap-6 mb-8">
              <div>
                <h3 className="text-white text-lg font-semibold mb-2">What We Are?</h3>
                <p className="text-slate-text text-sm leading-relaxed">
                  We are a leading provider of groundbreaking software solutions, transforming the way businesses operate and succeed.
                </p>
              </div>
              <div>
                <h3 className="text-white text-lg font-semibold mb-2">Our Promise</h3>
                <p className="text-slate-text text-sm leading-relaxed">
                  Providing the greatest learning and connection community. Go to market quickly without the cost-quality-speed compromise.
                </p>
              </div>
              <div>
                <h3 className="text-white text-lg font-semibold mb-2">Join Us</h3>
                <p className="text-slate-text text-sm leading-relaxed">
                  Your trusted partner in software innovation. Join our dynamic team at GNS Software and embark on a rewarding career journey filled with innovation, growth, and collaboration.
                </p>
              </div>
            </div>

            <div ref={statsRef} className="flex gap-8 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col">
                  <span className="font-heading text-2xl md:text-3xl font-bold text-cyan">
                    {stat.value}
                  </span>
                  <span className="text-slate-text text-sm mt-1">{stat.label}</span>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="border-cyan/30 text-cyan hover:bg-cyan/10 px-6 py-5 rounded-lg"
            >
              Join Our Team
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <div
            ref={dividerRef}
            className="absolute left-[54vw] top-[22vh] h-[56vh] w-px bg-slate-text/20"
            style={{ transformOrigin: 'top', opacity: 0 }}
          />

          <div
            ref={imageRef}
            className="absolute right-[8vw] top-1/2 -translate-y-1/2 w-[38vw] h-[56vh] max-w-[640px] rounded-xl overflow-hidden border border-cyan/10 shadow-card"
            style={{ opacity: 0 }}
          >
            <img
              src="/images/about_office.jpg"
              alt="GNS Office"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-slate-100">
        <div className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-cyan/20 to-transparent" />
          <div ref={aboutSecondaryRef} className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] mb-16 items-center about-animate">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Join Us</p>
                <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Your Trusted Partner in Software Innovation</h2>
                <p className="max-w-2xl text-slate-300 leading-relaxed">
                  Join our dynamic team at GNS Software and embark on a rewarding career journey filled with innovation, growth, and collaboration. We are constantly seeking talented individuals who are passionate about technology and driven to make a difference in the digital world.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-100">Quick Support</p>
                    <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                      We'll help you test bold new ideas while sharing your knowledge and expertise with our team.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-100">Experience</p>
                    <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                      Our exceptional team of over 100 skilled software experts brings years of industry experience.
                    </p>
                  </div>
                </div>
              </div>
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 shadow-xl shadow-black/30">
                <img src="/images/careers_image.jpg" alt="Team collaboration at GNS" className="h-full w-full object-cover" />
              </div>
            </div>

            <div id="about-works" className="mt-24 space-y-8 about-animate">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Our Works</p>
                  <h3 className="mt-3 text-3xl font-semibold text-white">A showcase of featured projects</h3>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6">
                <p className="max-w-xl text-slate-400 leading-relaxed mb-6">
                  Browse a collection of work examples that reflect our cross-industry delivery and technical expertise.
                </p>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredWorks.map((item) => (
                    <article key={item.title} className="flex flex-col rounded-[2rem] border border-white/10 bg-slate-950 overflow-hidden shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-cyan/30">
                      <div className="h-40 overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="mb-3">
                          <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs uppercase tracking-[0.24em] text-cyan-100">{item.category}</span>
                        </div>
                        <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                        <p className="text-slate-400 text-sm leading-relaxed mb-3">{item.description}</p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {item.tags.map((tag) => (
                            <span key={tag} className="rounded-full bg-slate-800 px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <a href="#about-cases" className="text-sm font-semibold text-cyan transition hover:text-cyan-200 inline-flex items-center gap-1 mt-auto">
                          View Project <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div id="about-cases" className="mt-24 space-y-8 about-animate">
              <div className="text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Case Studies</p>
                <h3 className="mt-3 text-3xl font-semibold text-white">Real outcomes from our work</h3>
              </div>

              <p className="max-w-xl text-slate-400 leading-relaxed text-center mx-auto">
                Deep-dive summaries of successful projects, business impact, and measurable results.
              </p>

              <div className="space-y-12">
                {caseStudies.map((caseStudy, index) => (
                  <div key={caseStudy.title} className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Image */}
                    <div className="w-full lg:w-1/2 overflow-hidden rounded-[2rem] border border-white/10">
                      <img 
                        src={caseStudy.image} 
                        alt={caseStudy.title}
                        className="w-full h-80 object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2 space-y-4">
                      <span className="inline-flex rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-100">{caseStudy.industry}</span>
                      <h4 className="text-2xl font-semibold text-white">{caseStudy.title}</h4>
                      <div className="space-y-3 text-sm text-slate-400">
                        <div>
                          <p className="font-semibold text-slate-100 mb-1">Challenge</p>
                          <p>{caseStudy.challenge}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-100 mb-1">Solution</p>
                          <p>{caseStudy.solution}</p>
                        </div>
                      </div>
                      <ul className="space-y-2 text-sm text-slate-400">
                        {caseStudy.results.map((result) => (
                          <li key={result} className="flex items-start gap-2">
                            <span className="mt-1 text-cyan">✓</span>
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="about-leadership" className="mt-24 mb-24 space-y-8 about-animate">
              <div className="text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Leadership Team</p>
                <h3 className="mt-3 text-3xl font-semibold text-white">You Dream It, We Make It!</h3>
              </div>

              <div className="space-y-8">
                <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-black/20">
                  <div className="grid gap-6 lg:grid-cols-[0.9fr_1.7fr]">
                    <div className="space-y-4 pr-6 text-slate-400">
                      <div>
                        <h2 className="text-5xl font-bold text-white">GNS</h2>
                        <p className="mt-1 text-xl font-semibold uppercase tracking-[0.2em] text-slate-300">SOFTWARE PVT LTD</p>
                      </div>
                      <p className="mt-3 text-slate-400">Converting knowledge to power</p>
                    </div>

                    <div className="space-y-4 text-slate-400">
                      <p>
                        GNS Software was founded in 2025 by entrepreneurs with over 1+ years of industry experience. We have successfully delivered many projects for our customers and are rapidly growing into a leading products and services company.
                      </p>
                      <p>
                        We identify market needs, opportunities and keep building products that can provide a niche solution.
                      </p>
                      <p>
                        We serve our customers with utmost commitment, quality and provide value for money services, along with a wide range of domains and technologies.
                      </p>
                      <p>
                        Write to us today for a no obligation consultation! Thank you for your business!
                      </p>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <h4 className="text-2xl font-semibold text-white">Meet the leaders</h4>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {leaders.map((leader) => (
                    <article key={leader.name} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-black/20">
                      <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan/10 text-3xl">👤</div>
                        <div>
                          <h4 className="text-2xl font-semibold text-white">{leader.name}</h4>
                          <p className="text-sm uppercase tracking-[0.24em] text-cyan-100">{leader.role}</p>
                        </div>
                      </div>
                      <p className="mt-6 text-slate-400 leading-relaxed">{leader.bio}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
