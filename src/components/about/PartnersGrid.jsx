import React from 'react';
import { Cpu, Network, Database, Cloud, Brain, Fingerprint, Bot, TerminalSquare } from 'lucide-react';

const PartnersGrid = () => {
  const technologies = [
    { Icon: Cpu, name: 'AI Hardware', color: 'from-cyan-500 to-blue-500', shadow: 'shadow-cyan-500/50' },
    { Icon: Network, name: 'Neural Nets', color: 'from-fuchsia-500 to-purple-500', shadow: 'shadow-fuchsia-500/50' },
    { Icon: Database, name: 'Big Data', color: 'from-emerald-500 to-teal-500', shadow: 'shadow-emerald-500/50' },
    { Icon: Cloud, name: 'Cloud AI', color: 'from-blue-400 to-indigo-500', shadow: 'shadow-blue-500/50' },
    { Icon: Brain, name: 'Deep Mind', color: 'from-purple-500 to-indigo-600', shadow: 'shadow-purple-500/50' },
    { Icon: Fingerprint, name: 'Bio Security', color: 'from-rose-500 to-pink-600', shadow: 'shadow-rose-500/50' },
    { Icon: Bot, name: 'Bot Frameworks', color: 'from-orange-400 to-red-500', shadow: 'shadow-orange-500/50' },
    { Icon: TerminalSquare, name: 'Code Gen', color: 'from-yellow-400 to-orange-500', shadow: 'shadow-yellow-500/50' }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)] -z-10"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
          <span className="label-pill mb-6 inline-flex items-center gap-2">
            <span className="text-cyan-400 text-[15px] animate-pulse">✦</span>
            Tech Stack
          </span>
          <h2 className="text-[36px] md:text-[48px] font-extrabold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
            Our Core <span className="gradient-text animate-gradient-x">Technologies</span>
          </h2>
          <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] font-medium drop-shadow-md">
            We leverage the most advanced frameworks and foundational models to build scalable, secure, and future-proof enterprise AI architectures.
          </p>
        </div>

        {/* Floating Animated Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {technologies.map((tech, index) => {
            const Icon = tech.Icon;
            return (
              <div 
                key={index} 
                className={`relative group rounded-3xl p-1 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] cursor-default`}
                data-aos="zoom-in" 
                data-aos-delay={index * 50}
              >
                {/* Animated Gradient Border */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-20 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-[2px]`}></div>
                
                {/* Inner Card */}
                <div className="relative h-full bg-slate-900/90 backdrop-blur-xl rounded-[23px] p-8 flex flex-col items-center justify-center gap-6 border border-white/5 group-hover:border-transparent transition-colors duration-500">
                  
                  {/* Floating Icon Container */}
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${tech.color} shadow-lg group-hover:${tech.shadow} group-hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-500 relative`}>
                    <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                    <Icon className="w-8 h-8 text-white relative z-10" strokeWidth={2.5} />
                  </div>
                  
                  {/* Title */}
                  <span className="text-white font-extrabold text-[17px] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-blue-100 transition-all duration-300">
                    {tech.name}
                  </span>
                  
                </div>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};

export default PartnersGrid;
