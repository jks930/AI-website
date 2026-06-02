import React from 'react';

const WhyChooseUs = () => (
  <section className="py-24 relative overflow-hidden">
    {/* Grid Background */}
    <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
      style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

      <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
        <span className="label-pill mb-6 inline-flex items-center gap-2">
          <span className="text-indigo-400 text-[15px] animate-pulse">✦</span>
          The Ariva Infotech Advantage
        </span>
        <h2 className="text-[36px] md:text-[48px] font-extrabold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
          Why <span className="gradient-text animate-gradient-x">Choose Us</span>
        </h2>
        <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] font-medium drop-shadow-md max-w-2xl mx-auto">
          We don’t just write code. We architect scalable, secure, and intelligent enterprise systems that drive measurable business outcomes.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch gap-8 max-w-5xl mx-auto">
        <div className="flex flex-col gap-8 w-full md:w-1/2 max-w-[400px]">
          {[
            { 
              title: 'Zero-Debt Engineering', 
              icon: '🛡️', 
              delay: 100,
              desc: 'Our AI-assisted code reviews and automated CI/CD pipelines ensure that your architecture remains clean, scalable, and free of technical debt.'
            },
            { 
              title: 'Rapid Talent Deployment', 
              icon: '⚡', 
              delay: 300,
              desc: 'Access our elite pool of 170+ approved technical professionals. We reduce hiring cycles from months to mere days.'
            }
          ].map((card, i) => (
            <div key={i}
              className="rounded-3xl p-10 card-lift glass group relative overflow-hidden"
              style={{border:'1px solid rgba(255,255,255,0.08)'}}
              data-aos="fade-up" data-aos-delay={card.delay}>
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-cyan-500/0 group-hover:from-indigo-500/10 group-hover:to-cyan-500/10 transition-all duration-500"></div>
              
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center text-2xl mb-6 shadow-[0_0_15px_rgba(99,102,241,0.2)] group-hover:shadow-[0_0_25px_rgba(99,102,241,0.4)] group-hover:scale-110 transition-all duration-300 border border-indigo-500/30">
                {card.icon}
              </div>
              <h3 className="text-[20px] font-extrabold text-white mb-3 group-hover:text-cyan-400 transition-colors">{card.title}</h3>
              <p className="text-blue-100/70 text-[15px] leading-[1.7]">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-center w-full md:w-1/2 max-w-[400px]">
          <div
            className="rounded-3xl p-10 card-lift glass group relative overflow-hidden h-full flex flex-col justify-center"
            style={{border:'1px solid rgba(255,255,255,0.08)'}}
            data-aos="fade-up" data-aos-delay={200}>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500"></div>
            
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-2xl mb-6 shadow-[0_0_15px_rgba(168,85,247,0.2)] group-hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] group-hover:scale-110 transition-all duration-300 border border-purple-500/30">
              🧠
            </div>
            <h3 className="text-[20px] font-extrabold text-white mb-3 group-hover:text-purple-400 transition-colors">Claude AI Experts</h3>
            <p className="text-blue-100/70 text-[15px] leading-[1.7]">
              As specialists in Anthropic's Claude family (Opus, Sonnet, Haiku), we deploy highly capable, reasoning-focused AI agents that automate your most complex enterprise workflows securely.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
