import React from 'react';
import { Search, Map, Cpu, Zap } from 'lucide-react';

const FeatureSteps = () => {
  const steps = [
    {
      title: 'Discovery & Agentification Audit',
      desc: 'We analyze your enterprise workflows to identify high-ROI opportunities for AI automation and agentic deployments.',
      iconColor: 'from-cyan-400 to-blue-500',
      icon: Search
    },
    {
      title: 'Strategy & Architecture Roadmap',
      desc: 'Our architects design a secure, scalable plan integrating Claude and other LLMs seamlessly into your existing stack.',
      iconColor: 'from-indigo-400 to-purple-500',
      icon: Map
    },
    {
      title: 'Seamless Implementation & Deployment',
      desc: 'Using zero-debt engineering practices, we rapidly deploy your custom AI agents and enterprise tools into production.',
      iconColor: 'from-fuchsia-400 to-pink-500',
      icon: Cpu
    },
    {
      title: 'Continuous Scaling & Support',
      desc: 'We provide 24/7 monitoring, ongoing model fine-tuning, and proactive scaling to ensure peak performance as you grow.',
      iconColor: 'from-emerald-400 to-teal-500',
      icon: Zap
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background line decorators */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 relative z-10 flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left: Vertical Steps List */}
        <div className="w-full lg:w-1/2 relative">
          <div className="mb-12">
            <h2 className="text-[32px] md:text-[40px] font-extrabold text-white leading-[1.1] tracking-tight">
              Our <span className="gradient-text animate-gradient-x">Integration</span> Process
            </h2>
          </div>

          <div className="space-y-10 relative">
            {/* Connecting line */}
            <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-white/10 hidden sm:block"></div>

            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex flex-col sm:flex-row items-start gap-6 group relative z-10" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.iconColor} flex items-center justify-center text-white flex-shrink-0 shadow-[0_0_20px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300 relative`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="pt-1">
                    <h3 className="text-[20px] font-extrabold text-white mb-2 group-hover:text-cyan-400 transition-colors">{step.title}</h3>
                    <p className="text-blue-100/70 text-[15px] leading-relaxed max-w-md">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Mockups */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end items-center gap-6 relative" data-aos="fade-left">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[100px] -z-10" />

          {/* Mockup 1 */}
          <div className="w-[260px] h-[520px] bg-slate-950 rounded-[2.5rem] border-[6px] border-slate-800 shadow-2xl relative overflow-hidden flex flex-col pt-6 px-3 pb-3 transform -translate-y-8 hover:-translate-y-12 transition-transform duration-500">
            <div className="absolute top-0 inset-x-0 h-5 bg-slate-800 rounded-b-2xl mx-14 z-20"></div>
            <div className="flex-1 rounded-2xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" alt="Data Analytics Dashboard" className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent flex items-end p-5">
                <div>
                  <h4 className="text-white font-bold text-lg mb-0.5 drop-shadow-md">Data Analytics</h4>
                  <p className="text-cyan-400 text-[11px] font-bold uppercase tracking-wider">Live Neural Feed</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Mockup 2 */}
          <div className="w-[260px] h-[520px] bg-slate-950 rounded-[2.5rem] border-[6px] border-slate-800 shadow-2xl relative overflow-hidden flex flex-col pt-6 px-3 pb-3 transform translate-y-8 hover:translate-y-4 transition-transform duration-500">
            <div className="absolute top-0 inset-x-0 h-5 bg-slate-800 rounded-b-2xl mx-14 z-20"></div>
            <div className="flex-1 rounded-2xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80" alt="AI Agent Workflow" className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent flex items-end p-5">
                <div>
                  <h4 className="text-white font-bold text-lg mb-0.5 drop-shadow-md">Agent Control</h4>
                  <p className="text-purple-400 text-[11px] font-bold uppercase tracking-wider">Workflow Active</p>
                </div>
              </div>
            </div>
          </div>

        </div>
        
      </div>
    </section>
  );
};

export default FeatureSteps;
