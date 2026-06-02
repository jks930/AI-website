import React from 'react';

const steps = [
  { num: '01', title: 'Discovery & Strategy',  desc: 'Business bottleneck mapping, Agentification audit, AI ROI assessment, Claude API blueprint', icon: '🔍', gradient: 'from-orange-500 to-amber-500' },
  { num: '02', title: 'Architecture & UI/UX',  desc: 'Modular system design, Claude API architecture, data privacy & security framework', icon: '🏗️', gradient: 'from-teal-500 to-emerald-500' },
  { num: '03', title: 'Agile AI Development',  desc: 'Sprint-based LLM integration, agent engineering, API ecosystem & frontend development', icon: '⚙️', gradient: 'from-blue-500 to-indigo-500' },
  { num: '04', title: 'QA & Agent Testing',    desc: 'AI accuracy checks, security audits, stress testing, bias verification, user acceptance', icon: '🧪', gradient: 'from-purple-500 to-violet-500' },
  { num: '05', title: 'Growth Engine Setup',   desc: 'SEO/SGE optimisation, PPC campaigns, AI-driven marketing funnels & content authority', icon: '📈', gradient: 'from-pink-500 to-rose-500' },
  { num: '06', title: 'Global Launch & Scale', desc: 'Multi-region deployment, predictive scaling, 24/7 monitoring & continuous improvement', icon: '🌐', gradient: 'from-indigo-500 to-cyan-500' },
];

const Methodology = () => (
  <section className="py-16 md:py-20 relative overflow-hidden" id="methodology">
    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

      <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
        <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>How We Work</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5 mt-4">
          AI Delivery <span className="gradient-text">Methodology</span>
        </h2>
        <p className="text-blue-200/70 text-[17px]">
          Structured · Rapid · Enterprise-Grade — From concept to agentified ecosystem in 6 proven steps
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <div key={i}
            className="group relative rounded-3xl p-8 card-lift"
            style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(12px)'}}
            data-aos="fade-up" data-aos-delay={i * 80}>

            <div className={`absolute -top-4 -right-4 w-12 h-12 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white text-sm font-black shadow-lg rotate-3 group-hover:rotate-0 transition-transform`}>
              {step.num}
            </div>

            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-2xl mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
              {step.icon}
            </div>

            <h3 className="text-[18px] font-bold text-white mb-3">{step.title}</h3>
            <p className="text-blue-200/60 text-[14px] leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Methodology;
