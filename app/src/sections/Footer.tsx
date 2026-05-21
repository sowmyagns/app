import { Linkedin, Twitter, Github, Instagram } from 'lucide-react';

const footerLinks = {
  company: [
    { label: 'About', href: '#about' },
    { label: 'Team', href: '#team' },
    { label: 'Careers', href: '#careers' },
    { label: 'Contact', href: '#contact' },
  ],
  services: [
    { label: 'Custom Web Development', href: '#custom-web-development' },
    { label: 'E-Commerce Solutions', href: '#e-commerce-solutions' },
    { label: 'Web Application Development', href: '#web-application-development' },
    { label: 'SEO & Digital Marketing', href: '#seo-digital-marketing' },
    { label: 'Work Monitoring Tool', href: '#work-monitoring-tool' },
    { label: 'Website Maintenance', href: '#website-maintenance' },
  ],
  resources: [
    { label: 'Case Studies', href: '#portfolio' },
    { label: 'Blog', href: '#' },
    { label: 'Documentation', href: '#' },
    { label: 'Support', href: '#' },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    if (href === '#') return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative w-full bg-navy border-t border-slate-text/10 z-[110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a 
              href="#" 
              className="font-heading text-3xl font-bold text-white hover:text-cyan transition-colors inline-block mb-4 flex items-center gap-2"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <img src="/images/logo.jpg" alt="GNS Logo" className="w-8 h-8 rounded-md object-cover" />
              GNS
            </a>
            <p className="text-slate-text text-sm leading-relaxed mb-4 max-w-sm">
              Building secure, scalable software products designed for performance and built for growth.
            </p>
            <p className="text-slate-text text-sm leading-relaxed mb-6 max-w-sm">
              For support and service inquiries, call <span className="text-white">+91 9059186584</span> or open our live chat.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-navy-light border border-slate-text/20 flex items-center justify-center text-slate-text hover:text-cyan hover:border-cyan/30 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slate-text hover:text-cyan text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slate-text hover:text-cyan text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slate-text hover:text-cyan text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-text/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-text text-sm">
            © {new Date().getFullYear()} GNS Software Pvt Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-text hover:text-cyan text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-text hover:text-cyan text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
