import React, { useEffect } from 'react';

const PrivacyPage = () => {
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
              Privacy <span className="gradient-text animate-gradient-x">Policy</span>
            </h1>
            <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] font-medium drop-shadow-md">
              Last updated: October 2025
            </p>
          </div>

          <div className="glass rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl text-blue-100/80 space-y-8" data-aos="fade-up" data-aos-delay="100">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
              <p className="leading-relaxed">Ariva Infotech ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. The Data We Collect</h2>
              <p className="leading-relaxed mb-4">We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                <li><strong>Technical Data:</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Your Data</h2>
              <p className="leading-relaxed">We will only use your personal data when the law allows us to. Most commonly, we will use your personal data to perform the contract we are about to enter into or have entered into with you, or where it is necessary for our legitimate interests (or those of a third party).</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Data Security</h2>
              <p className="leading-relaxed">We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.</p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPage;
