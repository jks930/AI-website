import React, { useState } from 'react';

const faqs = [
  { question: 'How do you ensure data security during AI integration?', answer: 'Security is our top priority. We employ enterprise-grade encryption, SOC 2 compliant infrastructure, and strictly isolate tenant data. When utilizing models like Claude, we ensure zero data retention policies are enforced so your proprietary information is never used for external model training.' },
  { question: 'How fast can you deploy specialized IT talent?', answer: 'Thanks to our pre-vetted pool of over 170+ approved H1B professionals and our AI-driven matching algorithms, our average time-to-fill for critical technical roles is under 7 days. We provide engineers who are ready to hit the ground running.' },
  { question: 'What is your engagement model for new AI projects?', answer: 'We begin with a comprehensive Discovery & Agentification Audit to identify high-ROI automation opportunities in your business. From there, we design a custom architecture roadmap, develop a rapid proof-of-concept (PoC), and then scale the solution into full production with 24/7 support.' },
  { question: 'Do you provide ongoing support after deployment?', answer: 'Absolutely. We offer Continuous Scaling & Support contracts that include 24/7 monitoring, automated code reviews to prevent technical debt, and regular model fine-tuning to ensure your AI systems remain highly accurate as your data evolves.' },
  { question: 'Which AI models do you specialize in?', answer: 'While we are model-agnostic, we have deep, specialized expertise in the Anthropic Claude family (Opus, Sonnet, Haiku) due to their superior reasoning, large context windows, and focus on Constitutional AI for safe enterprise deployments. We also frequently integrate OpenAI, LLaMA, and custom open-source models.' }
];

const FaqAccordion = () => {
  const [openIndex, setIndex] = useState(0);

  return (
    <section className="pt-32 md:pt-40 pb-24 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -mr-40 -mt-40" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[80px] pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

        <div className="text-center mb-16" data-aos="fade-up">
          <span className="label-pill mb-6 inline-flex items-center gap-2">
            <span className="text-cyan-400 text-[15px] animate-pulse">✦</span>
            Knowledge Base
          </span>
          <h2 className="text-[36px] md:text-[48px] font-extrabold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
            Frequently Asked <span className="gradient-text animate-gradient-x">Questions</span>
          </h2>
          <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] font-medium drop-shadow-md max-w-2xl mx-auto">
            Find answers to common questions about our AI solutions, IT staffing processes, and security protocols.
          </p>
        </div>

        <div className="flex justify-center mb-16" data-aos="fade-up" data-aos-delay="100">
          <div className="relative group w-full max-w-[500px] rounded-[2rem] p-2 bg-gradient-to-br from-white/10 to-transparent border border-white/10 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80" 
              alt="AI Core" 
              className="w-full h-auto object-cover rounded-3xl opacity-90 relative z-10 filter contrast-[1.1] saturate-[1.2]" 
            />
          </div>
        </div>

        <div className="space-y-5" data-aos="fade-up" data-aos-delay="200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="overflow-hidden rounded-2xl transition-all duration-300 glass group" 
                style={{
                  border: isOpen ? '1px solid rgba(6, 182, 212, 0.4)' : '1px solid rgba(255,255,255,0.1)',
                  boxShadow: isOpen ? '0 0 20px rgba(6,182,212,0.1)' : 'none'
                }}>
                <button
                  onClick={() => setIndex(isOpen ? -1 : index)}
                  className="w-full text-left px-8 py-5 font-bold transition-all duration-300 flex justify-between items-center"
                  style={{
                    background: isOpen ? 'rgba(6, 182, 212, 0.05)' : 'transparent',
                  }}>
                  <span className={`text-[17px] ${isOpen ? 'text-cyan-400' : 'text-white group-hover:text-blue-200'} transition-colors duration-300`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ml-4 transition-all duration-500 ${isOpen ? 'bg-cyan-500 text-white rotate-180 shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-white/10 text-white'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-8 pb-6 pt-2">
                    <p className="text-blue-100/70 text-[15px] leading-[1.8]">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqAccordion;
