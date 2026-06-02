import React from 'react';
import { Link } from 'react-router-dom';

const aiServices = [
  { id: 'generative-ai', title: 'Generative AI & LLMs',      desc: 'Anthropic Claude API, OpenAI GPT-4o, Llama fine-tuning for enterprise workflows, document intelligence, and AI agents.', icon: '🧠', color: 'from-indigo-500 to-purple-500', glow: 'rgba(99,102,241,0.3)' },
  { id: 'agentic-ai', title: 'Agentic AI Systems',         desc: 'Multi-agent orchestration via CrewAI & AutoGen — autonomous pipelines that execute complex business tasks end-to-end.', icon: '🤖', color: 'from-cyan-500 to-blue-500', glow: 'rgba(6,182,212,0.3)' },
  { id: 'ai-ml-engineering', title: 'AI/ML Engineering',          desc: 'Custom ML models, predictive analytics, RAG pipelines (Pinecone / Weaviate), LLM orchestration via LangChain.', icon: '⚙️', color: 'from-blue-500 to-indigo-500', glow: 'rgba(59,130,246,0.3)' },
  { id: 'ai-augmented-dev', title: 'AI-Augmented Development',   desc: 'GitHub Copilot X-powered sprints — 40% faster delivery. Zero-debt engineering with automated AI code reviews.', icon: '🚀', color: 'from-purple-500 to-pink-500', glow: 'rgba(168,85,247,0.3)' },
  { id: 'intelligent-automation', title: 'Intelligent Automation',     desc: 'AI process automation, predictive maintenance, self-healing microservices and serverless architectures.', icon: '⚡', color: 'from-orange-500 to-pink-500', glow: 'rgba(249,115,22,0.3)' },
  { id: 'digital-performance', title: 'Digital Performance & SEO',  desc: 'B2B SGE optimisation, high-intent PPC on LinkedIn/Google, and content authority to dominate AI search results.', icon: '📈', color: 'from-teal-500 to-cyan-500', glow: 'rgba(20,184,166,0.3)' },
];

const Apis = () => (
  <section className="pt-8 md:pt-10 pb-16 md:pb-20 relative overflow-hidden" id="services">
    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

      <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
        <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>AI Services Portfolio</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5 mt-4">
          Everything You Need to <span className="gradient-text">Scale with AI</span>
        </h2>
        <p className="text-blue-200/70 text-[17px] leading-relaxed">
          End-to-end AI capabilities purpose-built for enterprise transformation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {aiServices.map((svc, i) => (
          <Link to={`/services/${svc.id}`} key={i}
            className="group relative rounded-3xl p-8 hover:shadow-2xl card-lift block"
            style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(12px)'}}
            data-aos="fade-up" data-aos-delay={i * 80}>

            <div className={`absolute top-0 left-8 right-8 h-[2px] rounded-full bg-gradient-to-r ${svc.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

            <div className="mb-6 relative w-fit">
              <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${svc.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                style={{boxShadow:`0 8px 24px ${svc.glow}`}}>
                {svc.icon}
              </div>
            </div>

            <h3 className="text-[19px] font-bold text-white mb-3">{svc.title}</h3>
            <p className="text-blue-200/60 text-[14px] leading-relaxed">{svc.desc}</p>

            <div className="mt-6 flex items-center text-cyan-400 text-sm font-semibold gap-1">
              <span>Learn more</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-16" data-aos="fade-up">
        <a href="/services"
          className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold text-white text-sm tracking-wider shadow-xl hover:-translate-y-1 transition-all duration-300"
          style={{background:'linear-gradient(135deg,#6366f1,#06b6d4)', boxShadow:'0 0 30px rgba(99,102,241,0.3)'}}>
          View All Services
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7"/></svg>
        </a>
      </div>
    </div>
  </section>
);

export default Apis;
