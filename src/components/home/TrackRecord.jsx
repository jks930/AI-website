import React from 'react';

const stats = [
  { value: '10+',  label: 'Years Digital Excellence', icon: '🏆', gradient: 'from-blue-500 to-indigo-600' },
  { value: '150+', label: 'Technical Professionals',   icon: '👥', gradient: 'from-teal-500 to-emerald-500' },
  { value: '170+', label: 'Approved H1B Cases',        icon: '📋', gradient: 'from-purple-500 to-violet-500' },
  { value: '80%',  label: 'Placement Success Rate',    icon: '🎯', gradient: 'from-orange-500 to-pink-500' },
  { value: '38+',  label: 'US States Served',          icon: '🌎', gradient: 'from-cyan-500 to-blue-500' },
];

const milestones = [
  { year: '2016', label: 'Founded Delaware',    gradient: 'from-blue-500 to-indigo-600',   glow: 'rgba(99,102,241,0.5)' },
  { year: '2018', label: '18+ US States',       gradient: 'from-teal-500 to-emerald-500',  glow: 'rgba(20,184,166,0.5)' },
  { year: '2022', label: '38+ States & Hyd',   gradient: 'from-purple-500 to-violet-500',  glow: 'rgba(168,85,247,0.5)' },
  { year: '2024', label: 'Canada Expansion',    gradient: 'from-orange-500 to-amber-500',   glow: 'rgba(249,115,22,0.5)' },
  { year: '2025', label: 'Mexico & Brazil',     gradient: 'from-pink-500 to-rose-500',      glow: 'rgba(236,72,153,0.5)' },
  { year: '2026', label: 'AI-First Transform',  gradient: 'from-cyan-500 to-blue-500',      glow: 'rgba(6,182,212,0.5)' },
];

const TrackRecord = () => (
  <section className="py-16 md:py-20 relative overflow-hidden" id="track-record">
    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

      <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
        <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>Track Record</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5 mt-4">
          Metrics That Prove <span className="gradient-text">Enterprise Readiness</span>
        </h2>
        <p className="text-blue-200/70 text-[17px]">Delivery capability demonstrated over 10 years across 38+ states</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-24">
        {stats.map((stat, i) => (
          <div key={i}
            className="group rounded-3xl p-6 text-center card-lift"
            style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(12px)'}}
            data-aos="fade-up" data-aos-delay={i * 80}>
            <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-2xl mb-4 shadow-md group-hover:scale-110 transition-transform`}>
              {stat.icon}
            </div>
            <p className="text-3xl font-black gradient-text mb-1">{stat.value}</p>
            <p className="text-blue-300/60 text-[12px] font-medium uppercase tracking-wider leading-tight">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="text-center mb-12" data-aos="fade-up">
        <h3 className="text-3xl font-black text-white">
          Growth <span className="gradient-text">Milestones</span>
        </h3>
      </div>

      <div className="relative pt-8 pb-4 overflow-x-auto" data-aos="fade-up">
        <div className="absolute top-[2.75rem] left-[4%] right-[4%] h-[3px] min-w-[800px] rounded-full"
          style={{background:'linear-gradient(90deg,#6366f1,#06b6d4,#8b5cf6,#f97316,#ec4899,#06b6d4)'}} />
        <div className="flex justify-between items-start min-w-[800px] px-8">
          {milestones.map((m, i) => (
            <div key={i} className="flex flex-col items-center w-36 text-center" data-aos="fade-up" data-aos-delay={i * 80}>
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${m.gradient} flex items-center justify-center text-white text-[12px] font-black mb-4 ring-4 z-10 hover:scale-110 transition-transform cursor-default`}
                style={{boxShadow:`0 0 20px ${m.glow}`, ringColor:'rgba(255,255,255,0.1)'}}>
                {m.year}
              </div>
              <p className="text-blue-200/70 text-[13px] font-semibold leading-tight">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TrackRecord;
