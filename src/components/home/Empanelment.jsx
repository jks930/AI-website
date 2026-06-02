import React from 'react';
import { Link } from 'react-router-dom';

const offers = [
  { text: 'Dedicated Anthropic Claude AI / Generative AI integration team', icon: '🧠' },
  { text: 'Flexible models: Staff Augmentation · Project Teams · Managed Services', icon: '🔄' },
  { text: 'SLA-backed delivery with 24/7 global support across time zones', icon: '🌐' },
  { text: 'Rapid onboarding — pre-vetted H1B talent pool, deploy within days', icon: '⚡' },
  { text: 'White-label AI solutions and co-branded delivery capability', icon: '🏷️' },
  { text: 'Full IP transfer, zero vendor lock-in — clean, modular codebases', icon: '🔓' },
];

const contactDetails = [
  { label: 'Email',    value: 'info@arivainfotech.com',  href: 'mailto:info@arivainfotech.com' },
  { label: 'Website',  value: 'https://arivainfotech.com/',   href: 'https://arivainfotech.com/' },
  { label: 'US Phone', value: '+1-908-955-0321',       href: 'tel:+19089550321' },
  { label: 'India',    value: '+91 97174 35004',       href: 'tel:+919717435004' },
  { label: 'HQ',       value: 'Pine Brook, NJ, USA',  href: null },
];

const Empanelment = () => (
  <section className="py-16 md:py-20 relative overflow-hidden" id="empanelment">
    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

      <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
        <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>Partnership Proposition</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5 mt-4">
          Our <span className="gradient-text">Empanelment</span> Proposition
        </h2>
        <p className="text-blue-200/70 text-[17px]">What Ariva Infotech brings to a strategic partnership</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

        {/* Left — What We Offer */}
        <div className="w-full lg:w-[58%]" data-aos="fade-right">
          <h3 className="text-2xl font-black gradient-text mb-8">What We Offer</h3>
          <div className="space-y-4">
            {offers.map((offer, i) => (
              <div key={i}
                className="group flex items-start gap-5 rounded-2xl p-5 hover:border-indigo-500/30 transition-all"
                style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(12px)'}}>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-xl flex-shrink-0 shadow-md group-hover:scale-110 transition-transform">
                  {offer.icon}
                </div>
                <p className="text-blue-100/80 text-[15px] leading-relaxed pt-2">{offer.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Get Started */}
        <div className="w-full lg:w-[42%]" data-aos="fade-left">
          <div className="relative rounded-3xl p-8 lg:p-10 text-white shadow-2xl overflow-hidden h-full"
            style={{background:'linear-gradient(135deg,#6366f1 0%,#1e3a8a 60%,#0c4a6e 100%)'}}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -mr-20 -mt-20" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-400/10 rounded-full blur-xl -ml-10 -mb-10" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
                style={{background:'rgba(255,255,255,0.12)', border:'1px solid rgba(255,255,255,0.2)'}}>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse inline-block" />
                <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-200">Free Consultation</span>
              </div>
              <h3 className="text-3xl font-black text-white mb-2">45-Min Agentification Audit</h3>
              <p className="text-blue-200/80 text-[15px] leading-relaxed mb-8">
                Free strategic session to identify where AI can save your business the most overhead.
              </p>
              <div className="h-px w-full bg-white/15 mb-8" />
              <div className="space-y-3 mb-10">
                {contactDetails.map((c, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="w-20 text-blue-300/70 text-[13px] font-semibold flex-shrink-0">{c.label}:</span>
                    {c.href
                      ? <a href={c.href} className="text-white text-[14px] hover:text-cyan-300 transition-colors">{c.value}</a>
                      : <span className="text-white text-[14px]">{c.value}</span>}
                  </div>
                ))}
              </div>
              <Link to="/contact"
                className="block w-full text-center py-4 rounded-2xl font-bold text-indigo-700 bg-white hover:bg-blue-50 transition-colors shadow-lg text-[15px] hover:-translate-y-0.5 transition-all duration-200">
                Book Free Audit →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Empanelment;
