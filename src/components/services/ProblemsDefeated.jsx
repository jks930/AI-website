import React from 'react';
import { Clock, DollarSign, DatabaseZap, ShieldAlert, Zap, TrendingUp, Cpu, Lock } from 'lucide-react';

const ProblemsDefeated = () => {
  return (
    <section className="py-24 relative overflow-hidden" id="problems">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
          <span className="label-pill mb-6 inline-flex items-center gap-2">
            <span className="text-indigo-400 text-[15px] animate-pulse">✦</span>
            Value Comparison
          </span>
          <h2 className="text-[36px] md:text-[48px] font-extrabold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
            The Ariva Infotech <span className="gradient-text animate-gradient-x">Advantage</span>
          </h2>
          <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] font-medium drop-shadow-md">
            Why leading enterprises choose Ariva Infotech over traditional legacy IT vendors.
          </p>
        </div>

        {/* Comparison Vertical Blocks */}
        <div className="max-w-5xl mx-auto flex flex-col gap-0 shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-[3rem] overflow-hidden border border-white/5 relative">
          
          {/* Middle divider line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block z-20"></div>

          {/* Traditional IT */}
          <div className="bg-slate-900/80 backdrop-blur-xl p-10 lg:p-16 relative border-b border-white/5" data-aos="fade-up">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-orange-500/5 pointer-events-none"></div>
            <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
              <div className="w-full md:w-5/12 flex flex-col items-center md:items-start justify-center">
                <span className="px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold tracking-widest uppercase mb-6 shadow-lg">Traditional IT Vendors</span>
                <div className="w-full h-[220px] rounded-3xl overflow-hidden drop-shadow-2xl border border-white/10 relative group">
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors z-10"></div>
                  <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80" alt="Legacy Servers" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
              </div>
              
              <div className="w-full md:w-7/12">
                <ul className="space-y-6">
                  {[
                    { title: 'Months-long Deployment', desc: 'Slow hiring cycles and rigid architectures delay your time-to-market.', icon: Clock, color: 'text-orange-400', bg: 'bg-orange-400/10' },
                    { title: 'Mounting Technical Debt', desc: 'Outdated codebases that become exponentially more expensive to maintain.', icon: DatabaseZap, color: 'text-red-400', bg: 'bg-red-400/10' },
                    { title: 'Bloated Overhead Costs', desc: 'Paying for massive teams when targeted AI automation could do the job.', icon: DollarSign, color: 'text-amber-400', bg: 'bg-amber-400/10' },
                    { title: 'Data Vulnerabilities', desc: 'Legacy systems lacking modern zero-trust protocols and encryption.', icon: ShieldAlert, color: 'text-rose-400', bg: 'bg-rose-400/10' }
                  ].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <li key={index} className="flex items-start gap-5">
                        <div className={`w-12 h-12 flex-shrink-0 ${item.bg} rounded-2xl flex items-center justify-center border border-white/5`}>
                          <Icon className={`w-5 h-5 ${item.color}`} />
                        </div>
                        <div className="pt-1">
                          <span className="text-[17px] font-bold text-white block mb-1">{item.title}</span>
                          <p className="text-slate-400 text-[14px] leading-relaxed">{item.desc}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Ariva Infotech Platform */}
          <div className="bg-[#020617] backdrop-blur-xl p-10 lg:p-16 relative" data-aos="fade-up">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-indigo-600/10 pointer-events-none"></div>
            
            {/* Glow orb */}
            <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-cyan-500/20 rounded-full blur-[80px] -translate-y-1/2 pointer-events-none z-0"></div>

            <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
              <div className="w-full md:w-5/12 flex flex-col items-center md:items-start justify-center">
                <span className="px-4 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-[11px] font-bold tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(6,182,212,0.3)]">Ariva Infotech Architecture</span>
                <div className="w-full h-[220px] rounded-3xl overflow-hidden drop-shadow-[0_0_30px_rgba(6,182,212,0.2)] border border-cyan-500/30 relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10 opacity-60"></div>
                  <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80" alt="AI Architecture" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
              </div>
              
              <div className="w-full md:w-7/12">
                <ul className="space-y-6">
                  {[
                    { title: 'Rapid Agentic Deployment', desc: 'From Discovery to Production in weeks. 170+ approved experts ready to deploy.', icon: Zap, color: 'text-cyan-400', bg: 'bg-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.3)]' },
                    { title: 'Zero-Debt Engineering', desc: 'AI-assisted code reviews ensure a pristine, infinitely scalable codebase.', icon: Cpu, color: 'text-indigo-400', bg: 'bg-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.3)]' },
                    { title: 'Maximized ROI', desc: 'Replace bloated workflows with highly efficient, intelligent AI automations.', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.3)]' },
                    { title: 'SOC 2 Enterprise Security', desc: 'Military-grade encryption and strict data-isolation protocols by default.', icon: Lock, color: 'text-blue-400', bg: 'bg-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.3)]' }
                  ].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <li key={index} className="flex items-start gap-5">
                        <div className={`w-12 h-12 flex-shrink-0 ${item.bg} rounded-2xl flex items-center justify-center border border-white/10`}>
                          <Icon className={`w-5 h-5 ${item.color}`} />
                        </div>
                        <div className="pt-1">
                          <span className="text-[17px] font-bold text-white block mb-1 drop-shadow-md">{item.title}</span>
                          <p className="text-blue-100/70 text-[14px] leading-relaxed">{item.desc}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default ProblemsDefeated;
