import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type LucideIcon, Activity, BarChart3, CheckSquare2, Cloud, Code2, CreditCard, Database, DollarSign, FileText, Globe2, Headphones, LayoutGrid, Link, Monitor, Package, Palette, RefreshCcw, Search, ShieldCheck, ShoppingCart, Share2, Smartphone, Truck, Users, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 'custom-web-development',
    icon: Code2,
    title: 'Custom Web Development',
    description: 'We create tailored websites with seamless functionality and stunning designs, ensuring a unique digital presence.',
    subtitle: 'Tailored websites with seamless functionality and stunning designs, ensuring a unique digital presence',
    sectionTitle: 'Build Your Digital Presence',
    sectionText1: 'We create tailored websites with seamless functionality and stunning designs, ensuring a unique digital presence. Our team of expert developers uses the latest technologies and best practices to deliver websites that not only look great but also perform exceptionally well.',
    sectionText2: 'From responsive layouts to custom integrations, we build websites that reflect your brand identity and drive business growth.',
    featureTitle: 'Web development',
    features: [
      {
        title: 'Responsive Design for All Devices',
        description: 'Your website will look perfect and function flawlessly on desktops, tablets, and mobile devices.',
      },
      {
        title: 'Modern UI/UX Implementation',
        description: 'Intuitive user interfaces and engaging user experiences that keep visitors coming back.',
      },
      {
        title: 'Performance Optimization',
        description: 'Fast loading times and optimized code ensure your website performs at peak efficiency.',
      },
      {
        title: 'SEO-Friendly Structure',
        description: 'Clean code and optimized structure help search engines index and rank your website effectively.',
      },
      {
        title: 'Cross-Browser Compatibility',
        description: 'Your website will work seamlessly across all major browsers and platforms.',
      },
    ],
    ctaTitle: 'Ready to Build Your Website?',
    ctaText: 'Let\'s discuss how we can create a custom website that represents your brand and drives results.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80',
    imgAlt: 'Custom Web Development',
  },
  {
    id: 'e-commerce-solutions',
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description: 'We build powerful e-commerce platforms that drive sales with secure payments and user-friendly designs.',
    subtitle: 'Powerful e-commerce platforms that drive sales with secure payments and user-friendly designs',
    sectionTitle: 'Build Your Online Store',
    sectionText1: 'We build powerful e-commerce platforms that drive sales, with secure payment integration and user-friendly designs. Our e-commerce solutions are designed to provide seamless shopping experiences and maximize your online revenue.',
    sectionText2: 'Whether you\'re launching a new online store or upgrading an existing one, we create custom e-commerce solutions tailored to your business needs, ensuring scalability, security, and exceptional user experience.',
    featureTitle: 'E-commerce platform',
    features: [
      {
        title: 'Secure Payment Gateways',
        description: 'Integration with trusted payment processors including Stripe, PayPal, and Razorpay for secure transactions.',
      },
      {
        title: 'Inventory Management',
        description: 'Real-time inventory tracking, stock alerts, and automated reorder notifications to keep your products in stock.',
      },
      {
        title: 'Order Tracking System',
        description: 'Complete order management with real-time tracking, automated email notifications, and shipping integration.',
      },
      {
        title: 'Multi-Vendor Support',
        description: 'Enable multiple vendors to sell through your platform with individual dashboards and commission management.',
      },
      {
        title: 'Mobile Commerce Ready',
        description: 'Fully responsive design optimized for mobile devices with progressive web app capabilities for native app-like experience.',
      },
      {
        title: 'Analytics & Reporting',
        description: 'Comprehensive analytics dashboard with sales reports, customer insights, and performance metrics to drive business decisions.',
      },
    ],
    ctaTitle: 'Ready to Start Your E-Commerce Journey?',
    ctaText: 'Let\'s discuss how we can build a powerful e-commerce platform that drives sales and grows your business.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=80',
    imgAlt: 'E-Commerce Solutions',
  },
  {
    id: 'web-application-development',
    icon: LayoutGrid,
    title: 'Web Application Development',
    description: 'From SaaS platforms to custom applications, we develop scalable web solutions that boost business efficiency.',
    subtitle: 'Scalable web solutions from SaaS platforms to custom applications that boost business efficiency',
    sectionTitle: 'Build Scalable Applications',
    sectionText1: 'From SaaS platforms to custom applications, we develop scalable web solutions that boost business efficiency. Our web applications are built with scalability, security, and performance in mind.',
    sectionText2: 'We leverage cutting-edge technologies and industry best practices to create robust applications that grow with your business.',
    featureTitle: 'Web application development',
    features: [
      {
        title: 'Custom Application Architecture',
        description: 'Tailored architecture designed specifically for your business needs and growth objectives.',
      },
      {
        title: 'Cloud-Based Solutions',
        description: 'Leverage cloud infrastructure for scalability, reliability, and cost-effectiveness.',
      },
      {
        title: 'API Development and Integration',
        description: 'Seamless integration with third-party services and APIs to extend functionality.',
      },
      {
        title: 'Real-Time Functionality',
        description: 'Real-time updates and notifications to keep users engaged and informed.',
      },
      {
        title: 'Scalable Infrastructure',
        description: 'Built to handle growth with infrastructure that scales as your business expands.',
      },
    ],
    ctaTitle: 'Ready to Build Your Web Application?',
    ctaText: 'Let\'s discuss how we can create a scalable web application that transforms your business operations.',
    image: 'https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?w=900&q=80',
    imgAlt: 'Web Application Development',
  },
  {
    id: 'seo-digital-marketing',
    icon: Search,
    title: 'SEO & Digital Marketing',
    description: 'We enhance online visibility through SEO, PPC, and content marketing, driving targeted traffic to your website.',
    subtitle: 'Enhance online visibility through SEO, PPC, and content marketing, driving targeted traffic to your website',
    sectionTitle: 'Grow Your Online Presence',
    sectionText1: 'We enhance online visibility through SEO, PPC, and content marketing, driving targeted traffic to your website. Our digital marketing strategies are data-driven and focused on delivering measurable results.',
    sectionText2: 'Partner with us to transform your digital presence into a powerful driver of business success.',
    featureTitle: 'Digital marketing',
    features: [
      {
        title: 'Search Engine Optimization',
        description: 'Comprehensive SEO strategies to improve your website\'s rankings and organic visibility.',
      },
      {
        title: 'Pay-Per-Click Advertising',
        description: 'Strategic PPC campaigns to drive immediate traffic and conversions.',
      },
      {
        title: 'Content Marketing Strategy',
        description: 'Engaging content that attracts, educates, and converts your target audience.',
      },
      {
        title: 'Social Media Marketing',
        description: 'Build your brand and engage with customers across all major social media platforms.',
      },
      {
        title: 'Analytics and Reporting',
        description: 'Detailed analytics and insights to track performance and optimize your marketing efforts.',
      },
    ],
    ctaTitle: 'Ready to Boost Your Online Visibility?',
    ctaText: 'Let\'s discuss how we can create a digital marketing strategy that drives results and grows your business.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80',
    imgAlt: 'SEO & Digital Marketing',
  },
  {
    id: 'work-monitoring-tool',
    icon: Activity,
    title: 'Work Monitoring Tool',
    description: 'Comprehensive work monitoring and management solutions to track productivity and optimize team performance.',
    subtitle: 'Comprehensive work monitoring and management solutions to track productivity, manage tasks, and optimize team performance',
    sectionTitle: 'Optimize Team Performance',
    sectionText1: 'Comprehensive work monitoring and management solutions to track productivity, manage tasks, and optimize team performance. Our tools help businesses improve efficiency and achieve better outcomes.',
    sectionText2: 'Gain valuable insights into your team\'s work patterns and make data-driven decisions to boost productivity.',
    featureTitle: 'Work monitoring',
    features: [
      {
        title: 'Real-Time Activity Tracking',
        description: 'Monitor team activities in real-time to understand work patterns and identify optimization opportunities.',
      },
      {
        title: 'Task and Project Management',
        description: 'Organize and manage tasks and projects with powerful tracking and collaboration features.',
      },
      {
        title: 'Performance Analytics',
        description: 'Comprehensive analytics dashboards to track performance metrics and identify areas for improvement.',
      },
      {
        title: 'Team Collaboration Tools',
        description: 'Foster collaboration with built-in communication and coordination features.',
      },
      {
        title: 'Customizable Reporting',
        description: 'Generate detailed reports tailored to your needs with customizable templates and metrics.',
      },
    ],
    ctaTitle: 'Ready to Optimize Your Team\'s Performance?',
    ctaText: 'Let\'s discuss how our work monitoring tools can help improve productivity and efficiency.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80',
    imgAlt: 'Work Monitoring Tool',
  },
  {
    id: 'website-maintenance',
    icon: RefreshCcw,
    title: 'Website Maintenance',
    description: 'We provide ongoing support, security updates, and optimizations to ensure your website runs smoothly 24/7.',
    subtitle: 'Ongoing support, security updates, and optimizations to ensure your website runs smoothly 24/7',
    sectionTitle: 'Keep Your Website Running Smoothly',
    sectionText1: 'We provide ongoing support, security updates, and optimizations to ensure your website runs smoothly 24/7. Our maintenance services keep your website secure, updated, and performing at its best.',
    sectionText2: 'Focus on your business while we handle all the technical aspects of keeping your website up-to-date and secure.',
    featureTitle: 'Website maintenance',
    features: [
      {
        title: 'Regular Security Updates',
        description: 'Keep your website protected with timely security patches and vulnerability fixes.',
      },
      {
        title: 'Performance Monitoring',
        description: 'Continuous monitoring of website performance to ensure optimal speed and uptime.',
      },
      {
        title: 'Backup and Recovery',
        description: 'Regular automated backups to protect your data and quick recovery options when needed.',
      },
      {
        title: 'Content Updates',
        description: 'Keep your content fresh with regular updates, edits, and additions as needed.',
      },
      {
        title: 'Technical Support',
        description: 'Expert technical support available whenever you need assistance or have questions.',
      },
    ],
    ctaTitle: 'Ready to Keep Your Website Running Smoothly?',
    ctaText: 'Let\'s discuss how our maintenance services can keep your website secure, updated, and performing at its best.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&q=80',
    imgAlt: 'Website Maintenance',
  },
];

const featureIconMap: Record<string, LucideIcon> = {
  'Responsive Design for All Devices': Monitor,
  'Modern UI/UX Implementation': Palette,
  'Performance Optimization': Zap,
  'SEO-Friendly Structure': ShieldCheck,
  'Cross-Browser Compatibility': Globe2,
  'Secure Payment Gateways': CreditCard,
  'Inventory Management': Package,
  'Order Tracking System': Truck,
  'Multi-Vendor Support': Users,
  'Mobile Commerce Ready': Smartphone,
  'Analytics & Reporting': BarChart3,
  'Custom Application Architecture': LayoutGrid,
  'Cloud-Based Solutions': Cloud,
  'API Development and Integration': Link,
  'Real-Time Functionality': Zap,
  'Scalable Infrastructure': Code2,
  'Search Engine Optimization': Search,
  'Pay-Per-Click Advertising': DollarSign,
  'Content Marketing Strategy': FileText,
  'Social Media Marketing': Share2,
  'Real-Time Activity Tracking': Activity,
  'Task and Project Management': CheckSquare2,
  'Performance Analytics': BarChart3,
  'Team Collaboration Tools': Users,
  'Customizable Reporting': FileText,
  'Regular Security Updates': ShieldCheck,
  'Performance Monitoring': Activity,
  'Backup and Recovery': Database,
  'Content Updates': RefreshCcw,
  'Technical Support': Headphones,
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;

    if (!section || !header || !cards) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        header,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        cards.children,
        { y: 60, opacity: 0, scale: 0.98 },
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
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const subsections = section.querySelectorAll('.service-subsection');
      subsections.forEach((subsection) => {
        gsap.fromTo(
          subsection,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: subsection,
              start: 'top 85%',
              end: 'top 60%',
              scrub: false,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 md:py-28 z-30 bg-navy-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center max-w-[760px] mx-auto mb-16">
          <span className="font-mono-label text-cyan/70 mb-4 block">Our Services</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-6">
            Discover service areas designed for growth.
          </h2>
          <p className="text-slate-text text-base md:text-lg">
            Explore the services we provide, then jump directly to the section that matters most for your business.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative p-6 md:p-8 rounded-3xl bg-navy/50 border border-slate-text/10 card-hover"
            >
              <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center mb-5 group-hover:bg-cyan/20 transition-colors">
                <service.icon className="w-6 h-6 text-cyan" />
              </div>

              <h3 className="font-heading text-xl font-semibold text-white mb-3">{service.title}</h3>
              <p className="text-slate-text text-sm leading-relaxed mb-8">{service.description}</p>

              <button
                type="button"
                onClick={() => {
                  const target = document.querySelector(`#${service.id}`);
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="inline-flex items-center gap-2 text-cyan font-medium hover:text-white transition-colors"
              >
                Read More
                <span aria-hidden="true">→</span>
              </button>

              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan/5 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 space-y-24">
          {services.map((service) => (
            <section key={service.id} id={service.id} className="scroll-mt-28 service-subsection">
              <div className="space-y-12">
                <div className="text-center mx-auto max-w-2xl">
                  <h3 className="font-heading text-4xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-slate-text text-lg leading-relaxed">
                    {service.subtitle}
                  </p>
                </div>

                <div className="rounded-[32px] border border-slate-text/10 bg-slate-950 p-8 shadow-lg">
                  <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
                    <div className="space-y-6">
                      <h4 className="text-3xl font-semibold text-white">
                        {service.sectionTitle}
                      </h4>
                      <p className="text-slate-text text-lg leading-relaxed">
                        {service.sectionText1}
                      </p>
                      <p className="text-slate-text text-lg leading-relaxed">
                        {service.sectionText2}
                      </p>
                    </div>
                    <div className="overflow-hidden rounded-[32px] bg-slate-900">
                      <img
                        src={service.image}
                        alt={service.imgAlt}
                        className="h-full w-full min-h-[420px] object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-center text-2xl font-semibold text-white">
                    Key Features
                  </h4>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {service.features.map((feature) => {
                    const FeatureIcon = featureIconMap[feature.title] ?? service.icon;
                    return (
                      <div
                        key={feature.title}
                        className="rounded-3xl border border-slate-text/10 bg-slate-950 p-5 shadow-sm"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan/10 text-cyan">
                            <FeatureIcon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-semibold text-white">{feature.title}</p>
                          </div>
                        </div>
                        <p className="mt-4 text-slate-text text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
