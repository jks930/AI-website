import React from 'react';

const partners = [
  { title: 'Insight Global', subtitle: 'Staffing Partner',  gradient: 'from-blue-500 to-indigo-600' },
  { title: 'Tata Elxsi',     subtitle: 'AI Services',       gradient: 'from-orange-500 to-red-500' },
  { title: 'Wipro',          subtitle: 'IT Staffing',        gradient: 'from-purple-500 to-indigo-500' },
  { title: 'Birlasoft',      subtitle: 'Tech Solutions',    gradient: 'from-emerald-500 to-teal-500' },
  { title: 'LTI-Mindtree',   subtitle: 'Staffing Partner',  gradient: 'from-red-500 to-pink-500' },
  { title: 'LTTS',           subtitle: 'AI & Staffing',     gradient: 'from-blue-700 to-blue-500' },
  { title: 'Apexon',         subtitle: 'IT Solutions',     gradient: 'from-pink-500 to-rose-500' },
  { title: 'Sompo',          subtitle: 'Tech Partner',      gradient: 'from-teal-500 to-cyan-500' },
];

const statItems = [
  { value: '2',    label: 'Direct Enterprise Clients' },
  { value: '7',    label: 'Implementation Partners' },
  { value: '150+', label: 'Active Placements' },
  { value: '1.5×', label: 'Annual Growth Rate' },
];

const Partners = () => (
  <section className="py-16 md:py-20 relative overflow-hidden" id="partners">
    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

      <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
        <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>Clients & Partners</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5 mt-4">
          Trusted by <span className="gradient-text">Global Leaders</span>
        </h2>
        <p className="text-blue-200/70 text-[17px] leading-relaxed">
          Fortune 500 enterprises, global IT giants, and Accenture ecosystem partners
        </p>
      </div>

      {/* Partner cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-20">
        {partners.map((p, i) => (
          <div key={i}
            className="group rounded-2xl overflow-hidden cursor-pointer card-lift"
            style={{border:'1px solid rgba(255,255,255,0.1)'}}
            data-aos="fade-up" data-aos-delay={i * 60}>
            <div className={`h-24 bg-gradient-to-br ${p.gradient} flex items-center justify-center`}>
              <h3 className="text-xl font-black text-white text-center px-4 drop-shadow-md">{p.title}</h3>
            </div>
            <div className="py-3 px-4 text-center" style={{background:'rgba(255,255,255,0.05)'}}>
              <span className="text-cyan-300 text-[13px] font-semibold uppercase tracking-wider">{p.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Stats bar */}
      <div className="rounded-3xl overflow-hidden" data-aos="fade-up" data-aos-delay="200"
        style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(16px)'}}>
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {statItems.map((s, i) => (
            <div key={i} className="py-10 px-8 text-center hover:bg-white/5 transition-colors">
              <p className="text-4xl font-black gradient-text mb-2">{s.value}</p>
              <p className="text-blue-300/60 text-[13px] font-medium uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-blue-300/40 text-[14px] italic mt-8">
        + Many more Fortune 500 & global enterprise partners across USA, Canada, India and LATAM
      </p>
    </div>
  </section>
);

export default Partners;
