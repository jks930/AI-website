import React from 'react';
import { Link } from 'react-router-dom';

const reasons = [
  { title: '40% Faster AI Delivery',    desc: 'AI-augmented development via GitHub Copilot X / Cursor — enterprise quality without the wait.', icon: '⚡', gradient: 'from-indigo-500 to-blue-500' },
  { title: 'Anthropic Claude Experts',  desc: 'Dedicated Claude API team for enterprise integration — from prompt engineering to full agentic deployment.', icon: '🧠', gradient: 'from-cyan-500 to-teal-500' },
  { title: 'Zero Technical Debt',       desc: 'Automated AI code reviews ensure security hardening, 2026 compliance, and long-term maintainability.', icon: '🛡️', gradient: 'from-purple-500 to-indigo-500' },
  { title: 'Pre-Vetted Talent — Fast',  desc: 'Ready-to-deploy H1B talent pool (170+ approved). Average time-to-fill under 7 days for critical roles.', icon: '👥', gradient: 'from-orange-500 to-pink-500' },
  { title: 'Proven Scalability',        desc: 'Microservices + serverless — 1K to 1M users without architecture changes. Auto-scales before crashes.', icon: '📈', gradient: 'from-blue-500 to-cyan-500' },
  { title: '10 Years of Stability',     desc: 'Founded 2016. 38+ US states, 5 countries. Reliability of a veteran firm + agility of a startup.', icon: '🏆', gradient: 'from-pink-500 to-orange-500' },
];

const FAQ = () => (
  <section className="py-16 md:py-20 relative overflow-hidden" id="why-us"
    style={{background:'linear-gradient(160deg,#1e1b4b 0%,#1e3a8a 50%,#0c4a6e 100%)'}}>

    {/* Background */}
    <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
      style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -mr-40 -mt-40" />
    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[80px] pointer-events-none -ml-20 -mb-20" />

    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
          style={{background:'rgba(99,102,241,0.2)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>
          ⭐ Our Competitive Edge
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5 mt-4">
          Why <span className="gradient-text">Ariva Infotech</span>?
        </h2>
        <p className="text-blue-200/70 text-[17px] leading-relaxed">
          The competitive edge for enterprise AI & staffing partnerships
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reasons.map((r, i) => (
          <div key={i}
            className="group relative rounded-3xl p-8 card-lift cursor-default"
            style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',backdropFilter:'blur(10px)'}}
            data-aos="fade-up" data-aos-delay={i * 70}>

            {/* Hover gradient overlay */}
            <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${r.gradient} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-300`} />

            {/* Icon */}
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${r.gradient} flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              {r.icon}
            </div>

            <h3 className="text-[19px] font-bold text-white mb-3 group-hover:gradient-text transition-colors">{r.title}</h3>
            <p className="text-blue-200/60 text-[14px] leading-relaxed">{r.desc}</p>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-20" data-aos="fade-up">
        <Link to="/contact"
          className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold text-white text-sm tracking-wider shadow-xl hover:shadow-indigo-400/30 hover:-translate-y-1 transition-all duration-300"
          style={{background:'linear-gradient(135deg,#6366f1,#06b6d4)'}}>
          Book Your Free Agentification Audit →
        </Link>
      </div>
    </div>
  </section>
);

export default FAQ;
