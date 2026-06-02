import React, { useEffect } from 'react';
import PageBanner from '../components/layout/PageBanner';
import TeamGrid from '../components/about/TeamGrid';
import PartnersGrid from '../components/about/PartnersGrid';

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="flex-grow">
      
      <section className="pt-32 md:pt-40 pb-20 relative" id="about-intro">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="w-full lg:w-1/2 flex justify-center relative" data-aos="fade-right">
               {/* Decorative background shapes for image */}
               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
               <video 
                 src="/images/aboutee.mp4" 
                 autoPlay 
                 loop 
                 muted 
                 playsInline 
                 className="w-full max-w-[380px] h-auto object-contain rounded-3xl animate-float-slow drop-shadow-xl border-4 border-white/10 bg-black/20 mx-auto" 
               />
            </div>
            
            <div className="w-full lg:w-1/2" data-aos="fade-left">
              <div className="mb-10">
                <span className="label-pill mb-6 inline-flex items-center gap-2">
                  <span className="text-cyan-400 text-[15px] animate-pulse">✦</span>
                  About Us
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
                  We are a Machine Learning <span className="gradient-text animate-gradient-x">Solutions Firm</span> Experienced in AI
                </h1>
                <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] mb-4 font-medium drop-shadow-md max-w-2xl">
                  We are pioneers in bridging the gap between advanced artificial intelligence and enterprise-grade infrastructure. Our team of world-class engineers delivers scalable, secure, and intelligent solutions that transform how modern businesses operate.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Enterprise AI Integration',
                  'Predictive Analytics',
                  'Cloud Optimization',
                  '24/7 Strategic Support',
                  'Generative AI Agents',
                  'Secure Data Governance'
                ].map((item, index) => (
                  <div key={index} className="glass card-lift rounded-xl p-4 flex items-center gap-4 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 group cursor-default">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] flex-shrink-0">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span className="text-blue-50 font-bold tracking-wide text-[14px] group-hover:text-white transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <TeamGrid />
      <PartnersGrid />
    </main>
  );
};

export default AboutPage;
