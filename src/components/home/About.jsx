import React from 'react';

const About = () => {
  const features = ['Generative AI Integration', 'Agentic Workflows', 'Expert Talent Pool', 'Global Delivery', 'Zero-Debt Engineering', '24/7 Expert Support'];

  const claudeFeatures = [
    { title: 'Claude API Integration', desc: 'Full /v1/messages integration — document Q&A, code review, customer support & workflow automation at scale.', icon: '🔗' },
    { title: 'Responsible AI & Safety', desc: 'Constitutional AI alignment, bias mitigation, RLHF, and content policy compliance for regulated industries.', icon: '🛡️' },
    { title: 'Multi-Modal Pipelines', desc: 'PDF, image & document understanding using Claude native vision capabilities within RAG architectures.', icon: '🧩' },
  ];

  return (
    <section className="py-16 md:py-20 relative overflow-hidden" id="about">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-indigo-900/30 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-1/4 right-20 w-[300px] h-[300px] bg-cyan-900/20 rounded-full blur-2xl opacity-80" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

        {/* ── Part 1: Who We Are ── */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mb-32">

          {/* Left image/video with decorative frame */}
          <div className="w-full lg:w-1/2 flex flex-col items-center relative" data-aos="fade-right">
            
            {/* Video Container */}
            <div className="relative flex justify-center w-full">
              {/* Background shape */}
              <div className="absolute w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-3xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 rotate-6 -z-10" />
              <div className="absolute w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-3xl border-2 border-indigo-500/20 rotate-3 -z-10" />
              <video
                src="/images/408581825.webm"
                autoPlay
                loop
                muted
                playsInline
                className="w-[100%] max-w-none h-auto object-contain transform translate-x-4 animate-float-slow"
                style={{
                  mixBlendMode: 'screen',
                  filter: 'saturate(1.4) brightness(1.15)',
                  maskImage: 'radial-gradient(circle, white 45%, transparent 75%)',
                  WebkitMaskImage: 'radial-gradient(circle, white 45%, transparent 75%)',
                }}
              />
            </div>

            {/* Stats below video */}
            <div className="flex flex-col sm:flex-row gap-6 mt-8 w-full max-w-[420px] justify-center z-20 relative">
              <div 
                className="glass flex-1 rounded-2xl px-6 py-5 shadow-xl hover:-translate-y-2 transition-transform duration-300 border border-white/10 group overflow-hidden relative" 
                data-aos="fade-up" 
                data-aos-delay="400"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                <p className="text-4xl font-black mb-1 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 animate-gradient-x drop-shadow-md">10+</p>
                <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-2">Years of Excellence</p>
              </div>
              
              <div 
                className="glass flex-1 rounded-2xl px-6 py-5 shadow-xl hover:-translate-y-2 transition-transform duration-300 border border-white/10 group overflow-hidden relative" 
                data-aos="fade-up" 
                data-aos-delay="500"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                <p className="text-4xl font-black mb-1 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 animate-gradient-x drop-shadow-md">38+</p>
                <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-2">US States Served</p>
              </div>
            </div>

          </div>

          {/* Right text */}
          <div className="w-full lg:w-1/2" data-aos="fade-left">
            <span className="label-pill mb-6">Ariva Infotech, Inc.</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 mt-4">
              Who We <span className="gradient-text">Are</span>
            </h2>
            <p className="text-blue-200/70 text-[16px] leading-relaxed mb-8">
              Founded in 2016 in Delaware, Ariva Infotech evolved from a software house into a next-generation AI & Staffing Transformation company. We operate across <strong className="text-white">5 countries</strong>, serve <strong className="text-white">38+ US states</strong>, and combine cutting-edge AI with elite human talent to deliver outcomes — not just outputs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-blue-100 font-medium text-[14px]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Part 2: Claude AI ── */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left text */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1" data-aos="fade-right">
            <span className="label-pill mb-6">Enterprise Transformation</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 mt-4">
              Anthropic Claude AI
              <br/>
              <span className="gradient-text">Specialisation</span>
            </h2>
            <p className="text-blue-100/80 text-[16px] leading-relaxed mb-10">
              We have deep expertise in Claude API integration, agentic deployment, and building responsible AI systems. By combining Sonnet, Opus, and Haiku we deliver high-performance solutions tailored to your workflows.
            </p>

            <div className="space-y-5">
              {claudeFeatures.map((item, i) => (
                <div key={i} className="rounded-2xl p-5 flex items-start gap-5 hover:shadow-md transition-shadow"
                  style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)'}} data-aos="fade-up" data-aos-delay={i*100}>
                  <div className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</div>
                  <div>
                    <h3 className="text-[17px] font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-blue-200/70 text-[14px] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right image */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center relative" data-aos="fade-left">
            <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 blur-3xl -z-10" />
            <video 
              src="/images/ab.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full max-w-[460px] h-auto object-contain rounded-3xl animate-float drop-shadow-xl border-4 border-white/10 bg-black/20" 
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
