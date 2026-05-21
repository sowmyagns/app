import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

const servicesSubsections = [
  { label: 'Custom Web Development', href: '#custom-web-development' },
  { label: 'E-Commerce Solutions', href: '#e-commerce-solutions' },
  { label: 'Web Application Development', href: '#web-application-development' },
  { label: 'SEO & Digital Marketing', href: '#seo-digital-marketing' },
  { label: 'Work Monitoring Tool', href: '#work-monitoring-tool' },
  { label: 'Website Maintenance', href: '#website-maintenance' },
];

const aboutSubsections = [
  { label: 'Our Works', href: '#about-works' },
  { label: 'Case Studies', href: '#about-cases' },
  { label: 'Leadership Teams', href: '#about-leadership' },
];



export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
          isScrolled
            ? 'bg-navy/90 backdrop-blur-md border-b border-slate-text/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a
              href="#"
              className="flex items-center gap-2 hover:text-cyan transition-colors"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <img src="/images/logo.jpg" alt="GNS Logo" className="w-10 h-10 rounded-md object-cover" />
              <div className="flex flex-col">
                <span className="font-heading text-xl font-bold text-white">GNS</span>
                <span className="text-xs text-slate-text leading-none">SOFTWARE PVT LTD</span>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) =>
                link.label === 'Services' ? (
                  <div key={link.label} className="relative group">
                    <button
                      className="flex items-center gap-1 text-slate-text hover:text-white text-sm font-medium transition-colors"
                      onMouseEnter={() => setIsServicesDropdownOpen(true)}
                      onMouseLeave={() => setIsServicesDropdownOpen(false)}
                      onClick={() => scrollToSection(link.href)}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isServicesDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      className={`absolute top-full left-0 mt-2 bg-navy-light border border-slate-text/20 rounded-lg shadow-lg z-[1001] overflow-hidden transition-all duration-200 ${
                        isServicesDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}
                      onMouseEnter={() => setIsServicesDropdownOpen(true)}
                      onMouseLeave={() => setIsServicesDropdownOpen(false)}
                    >
                      {servicesSubsections.map((subsection) => (
                        <a
                          key={subsection.label}
                          href={subsection.href}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(subsection.href);
                            setIsServicesDropdownOpen(false);
                          }}
                          className="block px-4 py-2 text-slate-text hover:text-cyan hover:bg-navy-light/80 text-sm transition-colors whitespace-nowrap"
                        >
                          {subsection.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : link.label === 'About' ? (
                  <div key={link.label} className="relative group">
                    <button
                      className="flex items-center gap-1 text-slate-text hover:text-white text-sm font-medium transition-colors"
                      onMouseEnter={() => setIsAboutDropdownOpen(true)}
                      onMouseLeave={() => setIsAboutDropdownOpen(false)}
                      onClick={() => scrollToSection(link.href)}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isAboutDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      className={`absolute top-full left-0 mt-2 bg-navy-light border border-slate-text/20 rounded-lg shadow-lg z-[1001] overflow-hidden transition-all duration-200 ${
                        isAboutDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}
                      onMouseEnter={() => setIsAboutDropdownOpen(true)}
                      onMouseLeave={() => setIsAboutDropdownOpen(false)}
                    >
                      {aboutSubsections.map((subsection) => (
                        <a
                          key={subsection.label}
                          href={subsection.href}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(subsection.href);
                            setIsAboutDropdownOpen(false);
                          }}
                          className="block px-4 py-2 text-slate-text hover:text-cyan hover:bg-navy-light/80 text-sm transition-colors whitespace-nowrap"
                        >
                          {subsection.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slate-text hover:text-white text-sm font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                )
              )}
              <Button
                size="sm"
                className="bg-cyan hover:bg-cyan-dark text-navy font-semibold px-4 py-2 rounded-lg"
                onClick={() => scrollToSection('#contact')}
              >
                Get Started
              </Button>
            </div>

            <button
              className="md:hidden text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[999] bg-navy/98 backdrop-blur-lg transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) =>
            link.label === 'Services' ? (
              <div key={link.label} className="flex flex-col items-center gap-4">
                <button
                  className="text-white text-2xl font-heading font-semibold hover:text-cyan transition-colors flex items-center gap-2"
                  onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                >
                  {link.label}
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      isServicesDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isServicesDropdownOpen && (
                  <div className="flex flex-col gap-3">
                    {servicesSubsections.map((subsection) => (
                      <a
                        key={subsection.label}
                        href={subsection.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(subsection.href);
                          setIsMobileMenuOpen(false);
                          setIsServicesDropdownOpen(false);
                        }}
                        className="text-slate-text hover:text-cyan text-lg transition-colors"
                      >
                        {subsection.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : link.label === 'About' ? (
              <div key={link.label} className="flex flex-col items-center gap-4">
                <button
                  className="text-white text-2xl font-heading font-semibold hover:text-cyan transition-colors flex items-center gap-2"
                  onClick={() => setIsAboutDropdownOpen(!isAboutDropdownOpen)}
                >
                  {link.label}
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      isAboutDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isAboutDropdownOpen && (
                  <div className="flex flex-col gap-3">
                    {aboutSubsections.map((subsection) => (
                      <a
                        key={subsection.label}
                        href={subsection.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(subsection.href);
                          setIsMobileMenuOpen(false);
                          setIsAboutDropdownOpen(false);
                        }}
                        className="text-slate-text hover:text-cyan text-lg transition-colors"
                      >
                        {subsection.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                  setIsMobileMenuOpen(false);
                }}
                className="text-white text-2xl font-heading font-semibold hover:text-cyan transition-colors"
              >
                {link.label}
              </a>
            )
          )}
          <Button
            className="bg-cyan hover:bg-cyan-dark text-navy font-semibold px-8 py-4 rounded-lg mt-4"
            onClick={() => {
              scrollToSection('#contact');
              setIsMobileMenuOpen(false);
            }}
          >
            Get Started
          </Button>
        </div>
      </div>
    </>
  );
}
