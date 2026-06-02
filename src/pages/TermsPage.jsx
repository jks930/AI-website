import React, { useEffect } from 'react';

const TermsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="flex-grow">
      <section className="pt-32 md:pt-40 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -mr-40 -mt-40" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[80px] pointer-events-none -ml-20 -mb-20" />

        <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
          <div className="text-center mb-16" data-aos="fade-up">
            <span className="label-pill mb-6 inline-flex items-center gap-2">
              <span className="text-cyan-400 text-[15px] animate-pulse">✦</span>
              Legal
            </span>
            <h1 className="text-[36px] md:text-[48px] font-extrabold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-lg">
              Terms of <span className="gradient-text animate-gradient-x">Service</span>
            </h1>
            <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] font-medium drop-shadow-md">
              Last updated: October 2025
            </p>
          </div>

          <div className="glass rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl text-blue-100/80 space-y-8" data-aos="fade-up" data-aos-delay="100">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Agreement to Terms</h2>
              <p className="leading-relaxed">By accessing or using our website and services, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you do not have permission to access the Service.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Intellectual Property</h2>
              <p className="leading-relaxed">The Service and its original content, features and functionality are and will remain the exclusive property of Ariva Infotech and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Use License</h2>
              <p className="leading-relaxed mb-4">Permission is granted to temporarily download one copy of the materials (information or software) on Ariva Infotech' website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Limitation of Liability</h2>
              <p className="leading-relaxed">In no event shall Ariva Infotech, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TermsPage;
