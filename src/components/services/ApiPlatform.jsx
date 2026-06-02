import React from 'react';
import { BrainCircuit, BookOpenText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ApiPlatform = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Decorative Graphic */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
          <span className="label-pill mb-6 inline-flex items-center gap-2">
            <span className="text-cyan-400 text-[15px] animate-pulse">✦</span>
            Get Started
          </span>
          <h2 className="text-[36px] md:text-[48px] font-extrabold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
            Enterprise <span className="gradient-text animate-gradient-x">Integration Hub</span>
          </h2>
          <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] font-medium drop-shadow-md">
            Seamlessly integrate Anthropic's Claude and customized open-source models directly into your existing infrastructure.
          </p>
        </div>

        {/* API Cards */}
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          
          {/* Card 1 */}
          <div className="glass rounded-3xl p-10 md:p-12 shadow-xl border border-white/10 hover:border-cyan-500/30 flex flex-col md:flex-row items-center md:items-start gap-8 group transition-all duration-500 hover:-translate-y-2 relative overflow-hidden" data-aos="fade-up">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-indigo-500/0 group-hover:from-cyan-500/10 group-hover:to-indigo-500/10 transition-all duration-500"></div>

            <div className="w-24 h-24 flex-shrink-0 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-md group-hover:blur-xl group-hover:bg-cyan-500/40 transition-all duration-500"></div>
              <BrainCircuit className="relative z-10 w-12 h-12 text-cyan-400 group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="text-center md:text-left flex-grow relative z-10">
              <h3 className="text-[26px] font-extrabold text-white mb-3 group-hover:text-cyan-300 transition-colors">Claude API Deployment</h3>
              <p className="text-blue-100/70 text-[16px] leading-[1.7] mb-8">
                Harness the advanced reasoning capabilities of Claude Opus and Sonnet. We handle the entire API lifecycle including rate limiting, prompt engineering, and secure data routing.
              </p>
              <Link to="/contact" className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-105 transition-all duration-300 text-sm tracking-wide">
                BOOK CONSULTATION <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass rounded-3xl p-10 md:p-12 shadow-xl border border-white/10 hover:border-indigo-500/30 flex flex-col md:flex-row items-center md:items-start gap-8 group transition-all duration-500 hover:-translate-y-2 relative overflow-hidden" data-aos="fade-up" data-aos-delay="100">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/10 group-hover:to-purple-500/10 transition-all duration-500"></div>

            <div className="w-24 h-24 flex-shrink-0 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-md group-hover:blur-xl group-hover:bg-indigo-500/40 transition-all duration-500"></div>
              <BookOpenText className="relative z-10 w-12 h-12 text-indigo-400 group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="text-center md:text-left flex-grow relative z-10">
              <h3 className="text-[26px] font-extrabold text-white mb-3 group-hover:text-indigo-300 transition-colors">Custom Knowledge Bases (RAG)</h3>
              <p className="text-blue-100/70 text-[16px] leading-[1.7] mb-8">
                Connect LLMs securely to your proprietary documents. Our RAG architectures ensure models only output verified, hallucination-free answers based on your business logic.
              </p>
              <Link to="/contact" className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:scale-105 transition-all duration-300 text-sm tracking-wide">
                START INTEGRATION <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ApiPlatform;
