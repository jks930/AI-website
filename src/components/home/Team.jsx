import React from 'react';

const ecosystems = [
  { category: 'AI & LLM Stack',       icon: '🧠', gradient: 'from-blue-500 to-indigo-600', items: ['Anthropic Claude (Sonnet · Opus · Haiku)', 'LangChain · LlamaIndex · Semantic Kernel', 'Fine-tuned Llama 3.x · Mistral · GPT-4o', 'CrewAI · AutoGen (Multi-Agent Systems)', 'Pinecone · Weaviate · Milvus (Vector DBs)'] },
  { category: 'Web & API Engineering', icon: '💻', gradient: 'from-teal-500 to-emerald-500', items: ['Next.js 15+ · React 19 · Tailwind CSS', 'Node.js (TypeScript) · Python FastAPI', 'Rust & Go (FinTech high-concurrency)', 'WebSockets · gRPC (Real-Time Engines)', 'Microservices · Serverless Architectures'] },
  { category: 'Mobile & Cloud',        icon: '☁️', gradient: 'from-purple-500 to-violet-600', items: ['Flutter 4.x · React Native (Cross-Platform)', 'Kotlin (Android) · Swift (iOS)', 'AWS · Azure · GCP (Multi-Cloud)', 'Kubernetes · Docker · Terraform', 'Realm · SQLite (Offline-First)'] },
  { category: 'Data & Security',       icon: '🛡️', gradient: 'from-orange-500 to-pink-500', items: ['PostgreSQL · MongoDB · Redis', 'Apache Kafka (Event Streaming)', 'Zero-Trust Security Architecture', 'AI Code Reviews — Zero Technical Debt', 'GDPR · SOC2 · HIPAA Compliance'] },
];

const Team = () => (
  <section className="py-16 md:py-20 relative overflow-hidden" id="tech">
    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">

      <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
        <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>Technology Stack</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-5 mt-4">
          Our <span className="gradient-text">Technology Ecosystem</span>
        </h2>
        <p className="text-blue-200/70 text-[17px]">
          Scalability · Security · Intelligence — Technologies we deploy in production
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
        {ecosystems.map((eco, i) => (
          <div key={i}
            className="group rounded-3xl overflow-hidden card-lift"
            style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(12px)'}}
            data-aos="fade-up" data-aos-delay={i * 80}>
            <div className={`bg-gradient-to-br ${eco.gradient} px-7 py-6 flex items-center gap-4`}>
              <span className="text-3xl">{eco.icon}</span>
              <h3 className="text-[17px] font-bold text-white leading-tight">{eco.category}</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {eco.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${eco.gradient} mt-2 flex-shrink-0`} />
                    <span className="text-blue-200/70 text-[13px] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Team;
