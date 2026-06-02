import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageBanner from '../components/layout/PageBanner';

const serviceDetailsData = {
  'generative-ai': {
    title: 'Generative AI & LLMs',
    subtitle: 'Enterprise-Grade Generative AI Solutions',
    overview: 'Unlock unprecedented productivity and innovation with custom Generative AI models. We integrate cutting-edge LLMs (Large Language Models) like Anthropic Claude, OpenAI GPT-4o, and Llama into your existing workflows to create secure, compliant, and highly intelligent enterprise applications.',
    features: [
      { title: 'Custom LLM Fine-Tuning', desc: 'Train open-source or proprietary models on your private data for domain-specific accuracy.' },
      { title: 'Document Intelligence', desc: 'Extract, summarize, and query millions of complex documents instantly using advanced RAG.' },
      { title: 'Conversational Agents', desc: 'Deploy human-like AI assistants that understand context and can execute workflows.' },
      { title: 'Enterprise Security', desc: 'Air-gapped and private cloud deployments ensuring zero data leakage.' }
    ],
    gradient: 'from-indigo-500 to-purple-500',
    icon: '🧠'
  },
  'agentic-ai': {
    title: 'Agentic AI Systems',
    subtitle: 'Autonomous AI Agents for Complex Tasks',
    overview: 'Move beyond basic chatbots to autonomous Agentic AI. We build multi-agent systems using frameworks like CrewAI and AutoGen that can plan, reason, and execute multi-step business processes end-to-end without human intervention.',
    features: [
      { title: 'Multi-Agent Orchestration', desc: 'Coordinate multiple specialized AI agents to solve complex business problems collaboratively.' },
      { title: 'Autonomous Workflows', desc: 'Agents that can browse the web, write code, and interact with your APIs autonomously.' },
      { title: 'Self-Correcting Logic', desc: 'Built-in reasoning and verification loops to ensure high accuracy and reliability.' },
      { title: 'Human-in-the-Loop', desc: 'Seamlessly escalate critical decisions to human operators when necessary.' }
    ],
    gradient: 'from-cyan-500 to-blue-500',
    icon: '🤖'
  },
  'ai-ml-engineering': {
    title: 'AI/ML Engineering',
    subtitle: 'Scalable Machine Learning Architecture',
    overview: 'From predictive analytics to complex neural networks, our AI/ML engineering team builds the scalable infrastructure and models required to turn your raw data into predictive, actionable intelligence.',
    features: [
      { title: 'Predictive Analytics', desc: 'Forecast trends, customer behavior, and supply chain demands with high precision.' },
      { title: 'RAG Pipelines', desc: 'Implement robust Retrieval-Augmented Generation using Pinecone, Weaviate, or Milvus.' },
      { title: 'Computer Vision', desc: 'Automate quality control and visual inspection with custom vision models.' },
      { title: 'MLOps & Deployment', desc: 'Streamline model training, testing, and deployment with robust CI/CD for machine learning.' }
    ],
    gradient: 'from-blue-500 to-indigo-500',
    icon: '⚙️'
  },
  'ai-augmented-dev': {
    title: 'AI-Augmented Development',
    subtitle: 'Supercharge Your Engineering Teams',
    overview: 'Transform your software development lifecycle with AI. By integrating tools like GitHub Copilot X, Cursor, and automated code reviewers, we help your engineering teams ship 40% faster with significantly fewer bugs.',
    features: [
      { title: 'AI Pair Programming', desc: 'Accelerate coding velocity with context-aware AI code generation.' },
      { title: 'Automated Code Review', desc: 'Identify security vulnerabilities and anti-patterns before they merge.' },
      { title: 'Test Generation', desc: 'Automatically generate comprehensive unit and integration tests for legacy code.' },
      { title: 'Zero-Debt Engineering', desc: 'Use AI to refactor outdated codebases and maintain modern architectural standards.' }
    ],
    gradient: 'from-purple-500 to-pink-500',
    icon: '🚀'
  },
  'intelligent-automation': {
    title: 'Intelligent Automation',
    subtitle: 'Hyperautomation Powered by AI',
    overview: 'Combine RPA (Robotic Process Automation) with Artificial Intelligence to create intelligent automation systems that not only follow rules but can understand unstructured data, make decisions, and adapt to changes.',
    features: [
      { title: 'Cognitive Process Automation', desc: 'Automate complex tasks that require reading documents and understanding context.' },
      { title: 'Predictive Maintenance', desc: 'Anticipate equipment failures before they happen using IoT data and AI.' },
      { title: 'Self-Healing IT Operations', desc: 'AIOps systems that automatically detect, diagnose, and resolve server and network issues.' },
      { title: 'Intelligent Data Entry', desc: 'Eliminate manual data entry with AI-powered OCR and data extraction.' }
    ],
    gradient: 'from-orange-500 to-pink-500',
    icon: '⚡'
  },
  'digital-performance': {
    title: 'Digital Performance & SEO',
    subtitle: 'Dominate the New Era of Search',
    overview: 'Search is evolving. We optimize your digital presence for the age of AI, focusing on B2B Search Generative Experience (SGE), high-intent semantic search, and establishing content authority that AI models trust and cite.',
    features: [
      { title: 'SGE Optimization', desc: 'Format and structure your content to be featured in AI-generated search summaries.' },
      { title: 'Semantic SEO', desc: 'Optimize for entities and concepts rather than just traditional keywords.' },
      { title: 'High-Intent PPC', desc: 'Leverage AI bidding strategies to maximize ROI on LinkedIn and Google Ads.' },
      { title: 'Content Authority', desc: 'Build highly credible, expert-level content assets that establish your brand as an industry leader.' }
    ],
    gradient: 'from-teal-500 to-cyan-500',
    icon: '📈'
  },
  'enterprise-rag': {
    title: 'Enterprise RAG Systems',
    subtitle: 'Supercharge LLMs with Private Data',
    overview: 'Retrieval-Augmented Generation (RAG) is the gold standard for enterprise AI. We build highly scalable systems that securely index your proprietary databases and documents, allowing LLMs to answer questions accurately without hallucinating.',
    features: [
      { title: 'Vector Database Integration', desc: 'Implement high-performance vector search using Pinecone, Milvus, or Weaviate.' },
      { title: 'Semantic Search', desc: 'Go beyond keyword matching with AI-driven contextual search engines.' },
      { title: 'Real-Time Sync', desc: 'Keep your AI knowledge base constantly updated as your enterprise data changes.' },
      { title: 'Access Control', desc: 'Ensure AI models only retrieve documents the end-user has permission to view.' }
    ],
    gradient: 'from-blue-500 to-cyan-500',
    icon: '🗄️'
  },
  'predictive-analytics': {
    title: 'Predictive Analytics',
    subtitle: 'Turn Data into Foresight',
    overview: 'Leverage advanced machine learning algorithms to analyze historical data and predict future outcomes. From demand forecasting to churn prediction, we give your enterprise the foresight to act proactively.',
    features: [
      { title: 'Demand Forecasting', desc: 'Accurately predict inventory and supply chain demands to minimize waste.' },
      { title: 'Customer Churn AI', desc: 'Identify at-risk customers before they leave and trigger retention workflows.' },
      { title: 'Dynamic Pricing', desc: 'Automatically adjust pricing models in real-time based on market conditions.' },
      { title: 'Risk Modeling', desc: 'Assess and mitigate financial and operational risks with high-precision ML models.' }
    ],
    gradient: 'from-emerald-500 to-teal-500',
    icon: '🔮'
  },
  'cloud-ai-infra': {
    title: 'Cloud AI Infrastructure',
    subtitle: 'Scalable Architecture for AI Workloads',
    overview: 'AI requires immense compute power. We design, deploy, and manage highly scalable cloud environments on AWS, Azure, or GCP specifically optimized for training and running intensive AI models efficiently.',
    features: [
      { title: 'GPU Provisioning', desc: 'Cost-effectively manage GPU clusters for high-performance model training.' },
      { title: 'Serverless Inference', desc: 'Deploy AI models using serverless architectures to reduce costs during idle times.' },
      { title: 'Multi-Cloud Strategy', desc: 'Avoid vendor lock-in by designing portable infrastructure across major cloud providers.' },
      { title: 'Cost Optimization', desc: 'Implement FinOps practices to monitor and drastically reduce cloud compute bills.' }
    ],
    gradient: 'from-blue-600 to-indigo-600',
    icon: '☁️'
  },
  'computer-vision': {
    title: 'Computer Vision Solutions',
    subtitle: 'Teach Your Systems to See',
    overview: 'Unlock new capabilities with state-of-the-art computer vision models. We build systems that can analyze images, monitor video feeds in real-time, and extract spatial data for industrial and retail applications.',
    features: [
      { title: 'Automated Quality Control', desc: 'Detect manufacturing defects instantly with high-speed camera analysis.' },
      { title: 'Facial Recognition', desc: 'Secure access control and personalized experiences using advanced biometric AI.' },
      { title: 'Object Detection', desc: 'Track inventory, vehicles, or assets in real-time using live video feeds.' },
      { title: 'Spatial Computing', desc: 'Build foundational vision models for AR/VR and physical space analysis.' }
    ],
    gradient: 'from-purple-500 to-indigo-500',
    icon: '👁️'
  },
  'ai-security': {
    title: 'AI Security & Compliance',
    subtitle: 'Secure and Responsible AI Deployments',
    overview: 'Deploying AI introduces new threat vectors like prompt injection and data leakage. We provide comprehensive security audits, penetration testing, and compliance frameworks to ensure your AI systems are bulletproof.',
    features: [
      { title: 'Prompt Injection Defense', desc: 'Implement robust guardrails to prevent malicious users from hijacking your LLMs.' },
      { title: 'Data Privacy & SOC 2', desc: 'Ensure all AI data flows comply with GDPR, HIPAA, and SOC 2 requirements.' },
      { title: 'Bias Testing', desc: 'Evaluate and mitigate unfair biases in your machine learning models.' },
      { title: 'Red Teaming', desc: 'Aggressive adversarial testing to find vulnerabilities before they reach production.' }
    ],
    gradient: 'from-red-500 to-orange-500',
    icon: '🛡️'
  },
  'it-staff-augmentation': {
    title: 'IT Staff Augmentation',
    subtitle: 'Elite Engineering Talent, On-Demand',
    overview: 'Scale your engineering teams instantly. We provide pre-vetted, highly skilled AI engineers, data scientists, and full-stack developers who integrate seamlessly into your existing workflows and culture.',
    features: [
      { title: 'Rapid Deployment', desc: 'Fill critical technical roles with pre-vetted experts in under 7 days.' },
      { title: 'AI Specialists', desc: 'Access hard-to-find talent including LLM engineers and MLOps architects.' },
      { title: 'Seamless Integration', desc: 'Our engineers adapt entirely to your timezones, tools, and agile methodologies.' },
      { title: 'Flexible Scaling', desc: 'Scale your team up or down dynamically based on project demands without long-term overhead.' }
    ],
    gradient: 'from-cyan-500 to-blue-500',
    icon: '👥'
  },
  'ai-software-dev': {
    title: 'AI-Powered Software Dev',
    subtitle: 'The Future of Software Engineering',
    overview: 'We utilize AI-augmented development to build enterprise software faster and better. By integrating AI pair programmers and automated review tools, we deliver zero-debt engineering at unprecedented speeds.',
    features: [
      { title: '40% Faster Delivery', desc: 'Accelerate coding velocity using GitHub Copilot X and custom AI code generators.' },
      { title: 'Zero-Debt Engineering', desc: 'AI-driven refactoring ensures modern architectural standards are strictly maintained.' },
      { title: 'Automated Code Reviews', desc: 'Instantly identify security vulnerabilities, anti-patterns, and bugs before merging.' },
      { title: 'Intelligent Test Generation', desc: 'Automatically generate comprehensive unit and end-to-end tests for all new features.' }
    ],
    gradient: 'from-pink-500 to-rose-500',
    icon: '💻'
  },
  'mlops-cicd': {
    title: 'MLOps & CI/CD',
    subtitle: 'Industrial-Grade Machine Learning Ops',
    overview: 'Transition your AI models from the lab to production safely. We build end-to-end MLOps pipelines that automate the training, versioning, deployment, and monitoring of machine learning models.',
    features: [
      { title: 'Automated Pipelines', desc: 'CI/CD specifically designed for data science and machine learning workflows.' },
      { title: 'Model Versioning', desc: 'Track and manage datasets, code, and model weights perfectly over time.' },
      { title: 'Drift Monitoring', desc: 'Automatically detect when a model\'s accuracy degrades in production and trigger retraining.' },
      { title: 'A/B Testing', desc: 'Safely test champion/challenger models in live environments without risk.' }
    ],
    gradient: 'from-violet-500 to-purple-500',
    icon: '🔄'
  },
  'document-intelligence': {
    title: 'Document Intelligence',
    subtitle: 'Automate Unstructured Data Processing',
    overview: 'Unlock the value hidden in PDFs, emails, and forms. Our Document Intelligence solutions use advanced OCR and Natural Language Processing to extract, categorize, and act upon unstructured data instantly.',
    features: [
      { title: 'Intelligent OCR', desc: 'Go beyond basic text extraction to understand layout, tables, and handwriting.' },
      { title: 'Automated Categorization', desc: 'Use NLP to automatically route incoming documents to the correct department.' },
      { title: 'Data Extraction', desc: 'Instantly pull key-value pairs (like invoice numbers or dates) from diverse formats.' },
      { title: 'Compliance Archiving', desc: 'Automatically redact PII and securely archive documents according to legal standards.' }
    ],
    gradient: 'from-amber-500 to-orange-500',
    icon: '📄'
  },
  'data-engineering': {
    title: 'Data Engineering Pipelines',
    subtitle: 'The Foundation for Enterprise AI',
    overview: 'AI is only as good as the data feeding it. We engineer robust, real-time data pipelines, data lakes, and streaming architectures that collect, clean, and organize your enterprise data for AI consumption.',
    features: [
      { title: 'Real-Time Streaming', desc: 'Process millions of events per second using Kafka and Apache Spark.' },
      { title: 'Data Lakehouse Architecture', desc: 'Combine the best of data lakes and data warehouses for scalable analytics.' },
      { title: 'Automated ETL/ELT', desc: 'Design resilient pipelines that automatically extract, transform, and load data.' },
      { title: 'Data Quality & Governance', desc: 'Implement automated checks to ensure data integrity and track lineage.' }
    ],
    gradient: 'from-green-500 to-emerald-500',
    icon: '⚡'
  },
  'legacy-modernization': {
    title: 'Legacy AI Modernization',
    subtitle: 'Upgrade Monoliths with AI',
    overview: 'Transforming legacy code is traditionally slow and risky. We use advanced Generative AI to understand, refactor, and migrate outdated monolithic applications into modern, scalable microservices efficiently.',
    features: [
      { title: 'Code Translation', desc: 'Use AI to rapidly translate legacy languages (like COBOL) into modern stacks (like Java or Go).' },
      { title: 'Microservice Extraction', desc: 'Automatically identify domain boundaries to split monoliths into microservices.' },
      { title: 'Logic Documentation', desc: 'Generate comprehensive documentation for undocumented, decade-old systems.' },
      { title: 'Automated Regression Testing', desc: 'Ensure exact functional parity between the old system and the new modernized architecture.' }
    ],
    gradient: 'from-slate-500 to-gray-400',
    icon: '♻️'
  },
  'ai-integration': {
    title: 'AI Integration',
    subtitle: 'Seamlessly Embed AI into Your Workflows',
    overview: 'We help enterprises integrate powerful AI models directly into their existing software ecosystems. From CRM automation to custom internal tools, we make AI accessible across your entire organization.',
    features: [
      { title: 'API Connections', desc: 'Securely connect Claude, OpenAI, and custom models to your internal systems.' },
      { title: 'Workflow Automation', desc: 'Replace manual data entry and processing with intelligent automated pipelines.' },
      { title: 'Legacy System Support', desc: 'Bring modern AI capabilities to older monolithic applications without full rewrites.' },
      { title: 'Custom Dashboards', desc: 'Build intuitive interfaces for your team to interact with complex AI tools.' }
    ],
    gradient: 'from-blue-500 to-indigo-500',
    icon: '🔌'
  },
  'agentic-systems': {
    title: 'Agentic Systems',
    subtitle: 'Autonomous AI Workers',
    overview: 'Move beyond simple chatbots. We design multi-agent systems where AI instances collaborate, reason, and execute complex, multi-step tasks autonomously on behalf of your business.',
    features: [
      { title: 'Autonomous Workflows', desc: 'Deploy agents that can browse the web, use APIs, and complete tasks independently.' },
      { title: 'Multi-Agent Collaboration', desc: 'Create systems where a "manager" agent delegates tasks to specialized "worker" agents.' },
      { title: 'Tool Use & Calling', desc: 'Equip your AI with the ability to read databases, send emails, and trigger webhooks.' },
      { title: 'Human-in-the-Loop', desc: 'Ensure safety by requiring human approval for high-stakes actions.' }
    ],
    gradient: 'from-violet-500 to-fuchsia-500',
    icon: '🤖'
  },
  'ml-engineering': {
    title: 'ML Engineering',
    subtitle: 'Building Scalable Intelligence',
    overview: 'We turn theoretical data science into robust, production-ready software. Our ML engineers design architectures that can train and serve models efficiently at enterprise scale.',
    features: [
      { title: 'Model Deployment', desc: 'Package and deploy models as scalable APIs using Kubernetes and Docker.' },
      { title: 'Performance Optimization', desc: 'Reduce latency and compute costs for real-time inference.' },
      { title: 'Feature Stores', desc: 'Build centralized repositories for managing and serving ML features.' },
      { title: 'Continuous Training', desc: 'Implement pipelines that automatically retrain models on fresh data.' }
    ],
    gradient: 'from-emerald-500 to-teal-500',
    icon: '🧠'
  },
  'cloud-devops': {
    title: 'Cloud & DevOps',
    subtitle: 'Infrastructure for the AI Era',
    overview: 'Modern AI requires robust, highly available infrastructure. We design and implement automated DevOps pipelines and scalable cloud architectures on AWS, Azure, and GCP.',
    features: [
      { title: 'Infrastructure as Code', desc: 'Manage your cloud environments safely and reproducibly using Terraform.' },
      { title: 'CI/CD Pipelines', desc: 'Automate testing and deployment to ship features faster and safer.' },
      { title: 'GPU Provisioning', desc: 'Cost-effectively manage dynamic GPU clusters for AI workloads.' },
      { title: 'Security & Compliance', desc: 'Bake security into your infrastructure from day one (DevSecOps).' }
    ],
    gradient: 'from-orange-500 to-rose-500',
    icon: '☁️'
  }
};

const ServiceDetailsPage = () => {
  const { id } = useParams();
  const service = serviceDetailsData[id];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <main className="flex-grow pb-24">
        <section className="pt-32 md:pt-40 pb-12 relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-900/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-3xl mx-auto px-6 relative z-10" data-aos="fade-up">
            <span className="label-pill mb-4" style={{background:'rgba(239,68,68,0.15)',border:'1px solid rgba(239,68,68,0.3)',color:'#fca5a5'}}>404 Error</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6 mt-4 tracking-tight">
              Service <span className="text-red-400">Not Found</span>
            </h1>
            <p className="text-blue-200/70 text-[18px] leading-relaxed mb-10">
              The specific service or capability you are looking for does not exist or has been moved. 
              However, we offer a wide range of Enterprise AI solutions. Explore our core capabilities below.
            </p>
            <Link to="/" className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full transition-colors border border-white/20">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
              Return Home
            </Link>
          </div>
        </section>

        {/* Display all available services as fallback */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Object.entries(serviceDetailsData).map(([key, svc], idx) => (
              <Link to={`/services/${key}`} key={key} className="glass p-6 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all hover:-translate-y-1 group flex flex-col" data-aos="fade-up" data-aos-delay={(idx % 8) * 50}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.gradient} flex items-center justify-center text-2xl shadow-lg mb-4 group-hover:scale-110 transition-transform`}>
                  {svc.icon}
                </div>
                <h3 className="text-[17px] font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">{svc.title}</h3>
                <p className="text-[13px] text-blue-200/60 line-clamp-3 leading-relaxed flex-grow">{svc.overview}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow">
      {/* Service Hero Section */}
      <section className="pt-32 md:pt-40 pb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-900/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10 text-center" data-aos="fade-up">
          <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>Service Details</span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 mt-4 tracking-tight">
            {service.title.split(' ').slice(0, -1).join(' ')} <span className="gradient-text">{service.title.split(' ').slice(-1)}</span>
          </h1>
        </div>
      </section>

      <section className="pt-8 pb-20 relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
          
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Left Content */}
            <div className="w-full lg:w-3/5" data-aos="fade-right">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-3xl shadow-lg`}>
                  {service.icon}
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-white">{service.subtitle}</h2>
              </div>
              
              <p className="text-lg text-blue-100/80 leading-relaxed mb-10">
                {service.overview}
              </p>

              <h3 className="text-2xl font-bold text-white mb-6">Key Capabilities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md hover:bg-white/10 transition-colors">
                    <h4 className="text-xl font-bold text-cyan-400 mb-2">{feature.title}</h4>
                    <p className="text-sm text-blue-200/70 leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Sticky Sidebar */}
            <div className="w-full lg:w-2/5 sticky top-32" data-aos="fade-left">
              <div className="bg-slate-900/80 border border-indigo-500/30 p-8 rounded-3xl backdrop-blur-xl shadow-[0_0_40px_rgba(99,102,241,0.15)]">
                <h3 className="text-2xl font-black text-white mb-4">Ready to transform your business?</h3>
                <p className="text-blue-200/80 mb-8">
                  Schedule a consultation with our AI experts to discuss how {service.title} can be tailored to your specific enterprise needs.
                </p>
                <Link to="/contact" className="block w-full text-center px-8 py-4 rounded-full font-bold text-white tracking-wide shadow-xl hover:-translate-y-1 transition-all duration-300"
                  style={{background:'linear-gradient(135deg,#6366f1,#06b6d4)', boxShadow:'0 0 30px rgba(99,102,241,0.3)'}}>
                  Get Started Today
                </Link>
                
                <hr className="border-white/10 my-8" />
                
                <p className="text-sm text-center text-blue-100/50">
                  Or email us directly at <br/>
                  <a href="mailto:info@arivainfotech.com" className="text-cyan-400 hover:text-cyan-300 transition-colors mt-2 inline-block">info@arivainfotech.com</a>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetailsPage;
