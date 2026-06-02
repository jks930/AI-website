import React from 'react';
import { Link } from 'react-router-dom';

const staffingModels = [
  { title: 'Contract Staffing',      desc: 'Rapid deployment of pre-vetted contractors — Java, Python, AI/ML, DevOps, Cloud, QA and more.', icon: '👤', gradient: 'from-blue-500 to-indigo-600' },
  { title: 'Contract-to-Hire (C2H)', desc: 'Risk-free talent evaluation before full-time conversion. Flexible terms, zero search fees.', icon: '🤝', gradient: 'from-teal-500 to-emerald-500' },
  { title: 'Direct Placement',       desc: 'Permanent placement of senior technical, management and executive-level IT professionals.', icon: '💼', gradient: 'from-purple-500 to-indigo-500' },
  { title: 'AI-Augmented Recruiting',desc: 'Our IT Recruit AI platform automates sourcing, screening & scoring — reducing time-to-fill by 70%.', icon: '🤖', gradient: 'from-orange-500 to-pink-500' },
];

const specialisations = [
  'AI / ML Engineers', 'LLM / NLP Specialists',
  'Java / Python / Golang', 'Cloud (AWS / Azure / GCP)',
  'React / Node.js / Next.js', 'DevOps / Kubernetes / Docker',
  'Data Engineers / Architects', 'QA / Automation Engineers',
  'SAP / ERP Consultants', 'Cybersecurity Specialists',
  'Project Managers / Scrum', 'Business Analysts / Product',
];

const statItems = [
  { value: '170+', label: 'H1B Cases' },
  { value: '100+', label: 'Java Pros' },
  { value: '80%',  label: 'Fill Rate' },
  { value: '38+',  label: 'US States' },
];

const Compare = () => (
  <section className="pt-16 md:pt-20 pb-8 md:pb-10 relative overflow-hidden" id="staffing">
    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

      <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
        <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>IT Staffing</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5 mt-4">
          World-Class Talent, <span className="gradient-text">Delivered Fast</span>
        </h2>
        <p className="text-blue-200/70 text-[17px] leading-relaxed">
          Specialised talent solutions for Fortune 500 enterprises and global IT leaders
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Left — Staffing Models */}
        <div className="w-full lg:w-1/2 space-y-5" data-aos="fade-right">
          {staffingModels.map((m, i) => (
            <div key={i}
              className="group rounded-2xl p-6 flex items-start gap-5 card-lift"
              style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(12px)'}}>
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${m.gradient} flex items-center justify-center text-2xl flex-shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                {m.icon}
              </div>
              <div>
                <h3 className="text-[17px] font-bold text-white mb-1.5">{m.title}</h3>
                <p className="text-blue-200/60 text-[14px] leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right — Specialisations + Stats */}
        <div className="w-full lg:w-1/2 flex flex-col gap-8" data-aos="fade-left">
          <div>
            <h3 className="text-2xl font-black gradient-text mb-6">Specialisations We Place</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {specialisations.map((spec, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-100 font-medium text-[14px]">{spec}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl p-8 text-white overflow-hidden relative shadow-2xl"
            style={{background:'linear-gradient(135deg,#6366f1 0%,#06b6d4 100%)'}}>
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-white/10 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full" />
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {statItems.map((s, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl font-black text-white mb-1">{s.value}</p>
                  <p className="text-white/70 text-[12px] uppercase tracking-wider font-medium">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Compare;
