import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-[50vh] lg:min-h-[60vh] flex items-center overflow-hidden pt-10">
      
      {/* Background decoration matching About page */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        
        {/* Transparent AI Image (Left) */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full max-w-[700px] md:max-w-[900px] -ml-10 sm:-ml-20 md:-ml-32 lg:-ml-10 -mt-10 md:-mt-20 lg:-mt-32">
          <img 
            src="/images/hh.png" 
            alt="AI Background Left" 
            className="w-full h-auto object-contain opacity-40 animate-float-slow mix-blend-screen scale-110 sm:scale-100 origin-left"
          />
        </div>

        {/* Transparent AI Image (Right Mirrored) */}
        <div className="absolute top-1/2 right-0 w-full max-w-[700px] md:max-w-[900px] -mr-10 sm:-mr-20 md:-mr-32 lg:-mr-10 -mt-10 md:-mt-20 lg:-mt-32" style={{ transform: 'translateY(-50%) scaleX(-1)' }}>
          <img 
            src="/images/hh.png" 
            alt="AI Background Right" 
            className="w-full h-auto object-contain opacity-40 animate-float-slow mix-blend-screen scale-110 sm:scale-100 origin-left"
          />
        </div>

        {/* Glows */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-900/30 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-cyan-900/20 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32 w-full pt-20 pb-10 lg:pt-24 lg:pb-10">
        <div className="flex flex-col items-center justify-center text-center">

          <div
            className="w-full max-w-5xl xl:max-w-6xl flex flex-col items-center"
            data-aos="fade-up"
            data-aos-duration="900"
          >

            {/* Label */}
            <span
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[13px] md:text-[15px] font-black tracking-[0.2em] uppercase backdrop-blur-md bg-cyan-950/40 border border-cyan-400/50 shadow-[0_0_25px_rgba(6,182,212,0.4)] mb-6"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <span className="text-cyan-400 text-[16px] animate-pulse">
                ✦
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-indigo-300 drop-shadow-md">
                Ariva Infotech, Inc.
              </span>
            </span>

            {/* Heading */}
            <h1
              className="text-[32px] md:text-[44px] lg:text-[48px] font-extrabold text-white leading-[1.1] tracking-tighter mb-4 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              AI-Powered Technology
              <br />

              <span className="gradient-text animate-gradient-x drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                & IT Solutions
              </span>
            </h1>

            {/* Subtext */}
            <p
              className="text-white text-[11px] sm:text-[14px] md:text-[18px] mb-10 font-medium tracking-wide max-w-full leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] whitespace-nowrap flex items-center justify-center gap-1.5 sm:gap-3"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <span>Empanelment Proposal</span>
              <span className="text-cyan-400 font-bold">•</span>
              <span className="text-white font-medium">Empowering Enterprise with Anthropic Claude AI</span>
            </p>

            {/* CTA Buttons [NEW] */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-14" data-aos="fade-up" data-aos-delay="500">
              <a href="#services" className="relative group overflow-hidden rounded-full inline-flex items-center justify-center px-8 py-3.5 font-bold text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all duration-300 hover:-translate-y-1">
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-indigo-500 opacity-90 group-hover:opacity-100 transition-opacity"></span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out"></span>
                <span className="relative flex items-center gap-2 tracking-wide">
                  Explore Solutions
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </span>
              </a>
              <a href="#contact" className="glass rounded-full inline-flex items-center justify-center px-8 py-3.5 font-bold text-blue-100 hover:text-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
                <span className="tracking-wide">Contact Us</span>
              </a>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-8"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              {[
                {
                  value: '10+',
                  label: 'Years of Excellence',
                  colors: 'from-cyan-300 via-cyan-400 to-blue-500',
                  hoverBorder: 'hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                },
                {
                  value: '150+',
                  label: 'Tech Professionals',
                  colors: 'from-indigo-300 via-indigo-400 to-purple-500',
                  hoverBorder: 'hover:border-indigo-400/50 hover:shadow-[0_0_20px_rgba(129,140,248,0.2)]'
                },
                {
                  value: '5',
                  label: 'Global Countries',
                  colors: 'from-cyan-300 via-cyan-400 to-blue-500',
                  hoverBorder: 'hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                },
                {
                  value: '80%',
                  label: 'Placement Success',
                  colors: 'from-indigo-300 via-indigo-400 to-purple-500',
                  hoverBorder: 'hover:border-indigo-400/50 hover:shadow-[0_0_20px_rgba(129,140,248,0.2)]'
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`relative glass card-lift rounded-2xl p-5 text-center group cursor-default overflow-hidden border border-white/10 transition-all duration-500 ${stat.hoverBorder}`}
                >
                  {/* AI Shimmer Sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                  
                  {/* Tech Corner Accent */}
                  <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <p
                    className={`text-3xl md:text-4xl font-black mb-2 group-hover:scale-110 transition-transform duration-500 bg-clip-text text-transparent bg-gradient-to-r ${stat.colors} animate-gradient-x drop-shadow-sm`}
                  >
                    {stat.value}
                  </p>

                  <p className="text-[11px] text-blue-100/70 font-bold uppercase tracking-[0.15em] group-hover:text-white transition-colors duration-300">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Contact & Global Presence Info (Sleek Glass Bar) */}
            <div
              className="mt-12 w-full max-w-5xl xl:max-w-6xl"
              data-aos="fade-up"
              data-aos-delay="700"
            >
              <div className="glass rounded-3xl md:rounded-full px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-y-6 border border-white/20 hover:border-white/30 transition-colors duration-500 shadow-2xl backdrop-blur-3xl bg-slate-950/80">
                
                {/* Global Presence */}
                <div className="flex flex-wrap items-center justify-center gap-4 w-full md:w-auto">
                  <span className="text-[10px] text-blue-100/70 uppercase tracking-[0.2em] font-bold mr-2 hidden lg:block">Global</span>
                  <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-4">
                    <span className="flex items-center gap-2 text-white text-[14px] font-bold tracking-wide cursor-default">
                      <img src="https://flagcdn.com/w40/us.png" alt="USA Flag" className="w-5 h-auto rounded-sm shadow-sm" /> USA
                    </span>
                    <span className="text-white/30 text-xs hidden sm:block">•</span>
                    <span className="flex items-center gap-2 text-white text-[14px] font-bold tracking-wide cursor-default">
                      <img src="https://flagcdn.com/w40/in.png" alt="India Flag" className="w-5 h-auto rounded-sm shadow-sm" /> India
                    </span>
                    <span className="text-white/30 text-xs hidden sm:block">•</span>
                    <span className="flex items-center gap-2 text-white text-[14px] font-bold tracking-wide cursor-default">
                      <img src="https://flagcdn.com/w40/ca.png" alt="Canada Flag" className="w-5 h-auto rounded-sm shadow-sm" /> Canada
                    </span>
                    <span className="text-white/30 text-xs hidden sm:block">•</span>
                    <span className="flex items-center gap-2 text-white text-[14px] font-bold tracking-wide cursor-default">
                      <img src="https://flagcdn.com/w40/mx.png" alt="Mexico Flag" className="w-5 h-auto rounded-sm shadow-sm" /> Mexico
                    </span>
                    <span className="text-white/30 text-xs hidden sm:block">•</span>
                    <span className="flex items-center gap-2 text-white text-[14px] font-bold tracking-wide cursor-default">
                      <img src="https://flagcdn.com/w40/br.png" alt="Brazil Flag" className="w-5 h-auto rounded-sm shadow-sm" /> Brazil
                    </span>
                  </div>
                </div>
                
                <div className="w-full md:w-px h-px md:h-8 bg-gradient-to-b md:bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                
                {/* Contact Links */}
                <div className="flex flex-wrap items-center justify-center gap-6 w-full md:w-auto">
                  <a href="https://https://arivainfotech.com/" target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium">
                    <div className="w-7 h-7 rounded-full bg-cyan-400/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-cyan-400/20 transition-all border border-cyan-400/20">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                    </div>
                    arivainfotech.com
                  </a>
                  <a href="mailto:info@arivainfotech.com" className="group flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors text-sm font-medium">
                    <div className="w-7 h-7 rounded-full bg-indigo-400/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-400/20 transition-all border border-indigo-400/20">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    </div>
                    info@arivainfotech.com
                  </a>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>


    </section>
  );
};

export default Hero;