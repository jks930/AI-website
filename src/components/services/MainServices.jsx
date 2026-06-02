import React from 'react';
import { Database, Bot, BrainCircuit, CloudCog, ScanEye, ShieldCheck, ArrowRight, Users, Code, GitMerge, MessageSquareText, DatabaseZap, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

const MainServices = () => {
  const services = [
    { 
      id: 'generative-ai',
      title: 'Generative AI & Agents', 
      icon: Bot,
      desc: 'Deploy autonomous AI agents powered by Claude and other leading LLMs to automate complex, multi-step enterprise workflows securely.'
    },
    { 
      id: 'enterprise-rag',
      title: 'Enterprise RAG Systems', 
      icon: Database,
      desc: 'Supercharge LLMs with your private enterprise data. We build scalable Retrieval-Augmented Generation architectures to eliminate hallucinations.'
    },
    { 
      id: 'predictive-analytics',
      title: 'Predictive Analytics', 
      icon: BrainCircuit,
      desc: 'Leverage machine learning models to forecast market trends, optimize supply chains, and make data-driven decisions in real-time.'
    },
    { 
      id: 'cloud-ai-infra',
      title: 'Cloud AI Infrastructure', 
      icon: CloudCog,
      desc: 'Design and deploy highly scalable cloud environments optimized for the massive compute demands of training and running AI models.'
    },
    { 
      id: 'computer-vision',
      title: 'Computer Vision Solutions', 
      icon: ScanEye,
      desc: 'Implement state-of-the-art image and video analysis for automated quality control, facial recognition, and spatial computing.'
    },
    { 
      id: 'ai-security',
      title: 'AI Security & Compliance', 
      icon: ShieldCheck,
      desc: 'Ensure your AI deployments are SOC 2 compliant, bias-tested, and secure against prompt injection and data leakage.'
    },
    { 
      id: 'it-staff-augmentation',
      title: 'IT Staff Augmentation', 
      icon: Users,
      desc: 'Access our elite global pool of pre-vetted AI engineers, cloud architects, and full-stack developers ready to integrate with your team.'
    },
    { 
      id: 'ai-software-dev',
      title: 'AI-Powered Software Dev', 
      icon: Code,
      desc: 'Accelerate your delivery cycle by 40% with zero-debt engineering using AI pair programming and automated code reviews.'
    },
    { 
      id: 'mlops-cicd',
      title: 'MLOps & CI/CD', 
      icon: GitMerge,
      desc: 'End-to-end Machine Learning Operations to securely train, version, deploy, and monitor your enterprise models in production.'
    },
    { 
      id: 'document-intelligence',
      title: 'Document Intelligence', 
      icon: MessageSquareText,
      desc: 'Extract, summarize, and categorize unstructured data from millions of complex PDFs and documents instantly using advanced NLP.'
    },
    { 
      id: 'data-engineering',
      title: 'Data Engineering Pipelines', 
      icon: DatabaseZap,
      desc: 'Build robust data pipelines, real-time data lakes, and streaming architectures that serve as the foundation for your AI initiatives.'
    },
    { 
      id: 'legacy-modernization',
      title: 'Legacy AI Modernization', 
      icon: RotateCcw,
      desc: 'Automatically refactor and migrate outdated monolithic applications into modern, scalable microservices using AI code generation.'
    }
  ];

  return (
    <section className="pt-32 md:pt-40 pb-24 relative overflow-hidden" id="main-services">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -mr-40 -mt-40"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none -ml-40 -mb-40"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
          <span className="label-pill mb-6 inline-flex items-center gap-2">
            <span className="text-cyan-400 text-[15px] animate-pulse">✦</span>
            Our Services
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 mt-4 leading-[1.1] tracking-tight drop-shadow-lg">
            Our Core <span className="gradient-text animate-gradient-x">Capabilities</span>
          </h1>
          <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] font-medium drop-shadow-md">
            We deliver state-of-the-art artificial intelligence solutions tailored to modernize your architecture and scale your business operations.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} 
                className="glass rounded-3xl p-8 shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/10 hover:border-cyan-500/30 group relative overflow-hidden flex flex-col" 
                data-aos="fade-up" 
                data-aos-delay={index * 100}>
                
                {/* Background Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-indigo-500/0 group-hover:from-cyan-500/10 group-hover:to-indigo-500/10 transition-all duration-500"></div>

                <div className="w-16 h-16 rounded-2xl bg-slate-900/50 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-cyan-500 group-hover:to-indigo-500 group-hover:text-white transition-all duration-500 shadow-lg group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-white/5 relative z-10">
                  <Icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-[22px] font-extrabold text-white mb-4 group-hover:text-cyan-300 transition-colors relative z-10">{service.title}</h3>
                
                <p className="text-blue-100/70 text-[15px] leading-[1.7] mb-8 flex-grow relative z-10">
                  {service.desc}
                </p>
                
                <Link to={`/services/${service.id}`} className="inline-flex items-center text-cyan-400 font-bold text-sm tracking-wide hover:text-white transition-colors relative z-10 mt-auto w-max group/link">
                  Consult Experts 
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};

export default MainServices;

