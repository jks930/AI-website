import React, { useEffect } from 'react';

const CookiesPage = () => {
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
              Cookie <span className="gradient-text animate-gradient-x">Policy</span>
            </h1>
            <p className="text-blue-100/80 leading-relaxed text-[16px] md:text-[18px] font-medium drop-shadow-md">
              Last updated: October 2025
            </p>
          </div>

          <div className="glass rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl text-blue-100/80 space-y-8" data-aos="fade-up" data-aos-delay="100">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. What Are Cookies</h2>
              <p className="leading-relaxed">As is common practice with almost all professional websites, this site uses cookies, which are tiny files that are downloaded to your computer, to improve your experience. This page describes what information they gather, how we use it and why we sometimes need to store these cookies.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Cookies</h2>
              <p className="leading-relaxed mb-4">We use cookies for a variety of reasons detailed below. Unfortunately, in most cases there are no industry standard options for disabling cookies without completely disabling the functionality and features they add to this site.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. The Cookies We Set</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Site preferences cookies:</strong> In order to provide you with a great experience on this site we provide the functionality to set your preferences for how this site runs when you use it.</li>
                <li><strong>Analytics cookies:</strong> These cookies help us understand how visitors interact with our website, allowing us to improve the user experience.</li>
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Disabling Cookies</h2>
              <p className="leading-relaxed">You can prevent the setting of cookies by adjusting the settings on your browser (see your browser Help for how to do this). Be aware that disabling cookies will affect the functionality of this and many other websites that you visit.</p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CookiesPage;
