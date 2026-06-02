import React from 'react';
import { Link } from 'react-router-dom';

const PageBanner = ({ title, breadcrumb }) => {
  return (
    <section className="relative pt-32 md:pt-36 pb-16 md:pb-20 overflow-hidden">

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10 text-center">
        {/* Label */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
          style={{background:'rgba(99,102,241,0.2)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse inline-block" />
          Ariva Infotech
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">
          {title}
        </h1>
        <div className="flex items-center justify-center gap-3 text-sm font-medium">
          <Link to="/" className="text-blue-300/70 hover:text-white transition-colors uppercase tracking-widest">Home</Link>
          <span className="w-1 h-1 rounded-full bg-indigo-400" />
          <span className="text-white uppercase tracking-widest">{breadcrumb}</span>
        </div>
      </div>
    </section>
  );
};

export default PageBanner;
