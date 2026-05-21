import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const form = formRef.current;

    if (!section || !left || !form) return;

    const ctx = gsap.context(() => {
      // Left column animation
      gsap.fromTo(left, 
        { x: -40, opacity: 0 }, 
        { 
          x: 0, 
          opacity: 1, 
          duration: 0.8,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 30%',
            scrub: true,
          }
        }
      );

      // Form animation
      gsap.fromTo(form, 
        { x: 40, opacity: 0, scale: 0.98 }, 
        { 
          x: 0, 
          opacity: 1, 
          scale: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 30%',
            scrub: true,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for reaching out! We will get back to you within two business days.');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full py-20 md:py-28 z-[100] bg-navy"
      style={{
        background: 'linear-gradient(180deg, #0B0F19 0%, #0d1220 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column */}
          <div ref={leftRef}>
            <span className="font-mono-label text-cyan/70 mb-4 block">
              Contact
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-6">
              Ready when you are.
            </h2>
            <p className="text-slate-text text-base md:text-lg mb-10">
              Tell us what you're building. We'll respond within two business days.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <span className="text-slate-text text-sm block">Email</span>
                  <span className="text-white">hello@gnssoftware.com</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <span className="text-slate-text text-sm block">Phone</span>
                  <span className="text-white">+91 9059186584</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <span className="text-slate-text text-sm block">Office</span>
                  <span className="text-white">Level 1, Phoenix Tech Tower, Plot No. 14/46, 1 floor<br />Genpact Road, IDA-Uppal, Hyderabad, Telangana 500039</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-navy-light border border-slate-text/20 flex items-center justify-center text-slate-text hover:text-cyan hover:border-cyan/30 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-navy-light border border-slate-text/20 flex items-center justify-center text-slate-text hover:text-cyan hover:border-cyan/30 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-navy-light border border-slate-text/20 flex items-center justify-center text-slate-text hover:text-cyan hover:border-cyan/30 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div 
            ref={formRef}
            className="p-6 md:p-8 rounded-xl bg-navy-light/65 border border-slate-text/15"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-slate-text text-sm mb-2 block">Name</label>
                  <Input 
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-navy/50 border-slate-text/20 text-white placeholder:text-slate-text/50 focus:border-cyan/50"
                    required
                  />
                </div>
                <div>
                  <label className="text-slate-text text-sm mb-2 block">Email</label>
                  <Input 
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-navy/50 border-slate-text/20 text-white placeholder:text-slate-text/50 focus:border-cyan/50"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="text-slate-text text-sm mb-2 block">Company</label>
                <Input 
                  type="text"
                  placeholder="Your company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="bg-navy/50 border-slate-text/20 text-white placeholder:text-slate-text/50 focus:border-cyan/50"
                />
              </div>
              
              <div>
                <label className="text-slate-text text-sm mb-2 block">Message</label>
                <Textarea 
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-navy/50 border-slate-text/20 text-white placeholder:text-slate-text/50 focus:border-cyan/50 min-h-[140px] resize-none"
                  required
                />
              </div>
              
              <Button 
                type="submit"
                className="w-full bg-cyan hover:bg-cyan-dark text-navy font-semibold py-6 rounded-lg transition-all hover:shadow-glow"
              >
                Send Message
                <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
