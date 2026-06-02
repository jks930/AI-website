import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/* ── Animated counter ── */
const Counter = ({ end, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const duration = 1800;
        const step = Math.ceil(end / (duration / 16));
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(start);
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Footer = () => {
  const stats = [
    { val: 10, suf: '+', label: 'Years Excellence' },
    { val: 150, suf: '+', label: 'Professionals' },
    { val: 170, suf: '+', label: 'H1B Cases Won' },
    { val: 38, suf: '+', label: 'US States Served' },
  ];

  const links = {
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Our Services', path: '/services' },
      { name: 'Technology Stack', path: '/services' },
      { name: 'Case Studies', path: '#' },
      { name: 'Careers', path: '#' },
    ],
    Solutions: [
      { name: 'AI Integration', path: '/services/ai-integration' },
      { name: 'Agentic Systems', path: '/services/agentic-systems' },
      { name: 'IT Staffing', path: '/services/it-staff-augmentation' },
      { name: 'ML Engineering', path: '/services/ml-engineering' },
      { name: 'Cloud & DevOps', path: '/services/cloud-devops' },
    ],
    Resources: [
      { name: 'Blog', path: '/blog' },
      { name: 'FAQ', path: '/faq' },
      { name: 'Contact Us', path: '/contact' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
    ],
  };

  const socials = [
    { icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z', label: 'LinkedIn' },
    { icon: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z', label: 'Twitter' },
    { icon: 'M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z', label: 'GitHub' },
  ];

  return (
    <footer className="relative overflow-hidden"
      style={{background:'linear-gradient(160deg,#0f172a 0%,#1e1b4b 40%,#1e3a8a 100%)'}}>

      {/* Background glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-700/15 rounded-full blur-[120px] pointer-events-none -mr-60 -mt-60" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-700/10 rounded-full blur-[100px] pointer-events-none -ml-40 -mb-40" />

      <div className="relative z-10">
        {/* ── Stats Banner ── */}
        <div className="border-b border-white/10">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((s, i) => (
                <div key={i} className="text-center" data-aos="fade-up" data-aos-delay={i * 80}>
                  <p className="text-4xl font-black gradient-text mb-1">
                    <Counter end={s.val} suffix={s.suf} />
                  </p>
                  <p className="text-blue-300/70 text-sm uppercase tracking-wider font-medium">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Main Footer ── */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

            {/* Brand column */}
            <div className="lg:col-span-1" data-aos="fade-up">
              <Link to="/" className="inline-flex items-center gap-3 mb-6 group relative">
                <div className="absolute inset-0 blur-xl transition-opacity duration-500 rounded-full bg-white opacity-30 group-hover:opacity-60 scale-[1.3] -z-0"></div>
                <img src="/images/logooo.png" alt="Ariva Infotech" className="h-10 md:h-12 w-auto relative z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300" />
              </Link>
              <p className="text-[15px] leading-[1.8] text-slate-200 font-medium max-w-[280px]">
                AI-First Technology & IT Solutions firm operating across 5 countries. We deliver outcomes — not just outputs.
              </p>

              {/* Contact info */}
              <div className="space-y-2 text-[13px] text-blue-100/90 mb-8">
                <p>📧 info@arivainfotech.com</p>
                <p>📞 +1-908-955-0321</p>
                <p>📍 Ariva Infotech, 330 Changebridge Road, Suite 101, Pine Brook, NJ-07058</p>
              </div>

              {/* Social icons */}
              <div className="flex gap-3">
                {socials.map((s, i) => (
                  <a key={i} href="#" aria-label={s.label}
                    className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-blue-300 hover:text-white hover:bg-indigo-600 transition-all duration-200">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d={s.icon}/></svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(links).map(([heading, items], ci) => (
              <div key={ci} data-aos="fade-up" data-aos-delay={ci * 100 + 100}>
                <h4 className="text-white font-bold text-[15px] uppercase tracking-widest mb-6 relative">
                  {heading}
                  <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full" />
                </h4>
                <ul className="space-y-3">
                  {items.map((item, ii) => (
                    <li key={ii}>
                      <Link to={item.path}
                        className="text-blue-100/90 hover:text-white text-[14px] transition-colors flex items-center gap-2 group">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/50 group-hover:bg-cyan-400 transition-colors flex-shrink-0" />
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA Banner ── */}
        <div className="border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
                The Future is Autonomous.{' '}
                <span className="gradient-text">Let's Build It.</span>
              </h3>
              <p className="text-blue-200 text-[14px]">
                Ariva Infotech · Empowering Innovation, Delivering Excellence
              </p>
            </div>
            <Link to="/contact"
              className="flex-shrink-0 px-8 py-4 rounded-full font-bold text-white text-sm tracking-wider shadow-xl transition-all hover:-translate-y-1 hover:shadow-indigo-500/30"
              style={{background:'linear-gradient(135deg,#6366f1,#06b6d4)'}}>
              Book Free Audit →
            </Link>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-white/5">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-blue-200/70 text-[13px]">© 2025 Ariva Infotech, Inc. All rights reserved.</p>
            <div className="flex gap-6 text-blue-200/70 text-[13px]">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
