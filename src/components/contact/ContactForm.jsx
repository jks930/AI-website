import React from 'react';

const contactDetails = [
  {
    title: 'Global Headquarters (USA)',
    address: 'Ariva Infotech, 330 Changebridge Road, Suite 101, Pine Brook, NJ-07058',
    email: 'info@arivainfotech.com',
    phone: '+1-908-955-0321',
    icon: '🇺🇸',
  },
  {
    title: 'India Delivery Center',
    address: 'Hyderabad, Telangana, India',
    email: 'info@arivainfotech.com',
    icon: '🇮🇳',
  }
];

const ContactForm = () => (
  <section className="pt-32 md:pt-40 pb-24 relative overflow-hidden">
    {/* Background Glows */}
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-900/20 rounded-full blur-3xl pointer-events-none" />

    <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
      
      <div className="text-center mb-20" data-aos="fade-up">
        <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>Contact Us</span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 mt-4 tracking-tight">
          Let's Build the <span className="gradient-text">Future</span>
        </h1>
        <p className="text-blue-200/70 text-[16px] leading-relaxed max-w-2xl mx-auto">
          Ready to transform your enterprise with AI and elite engineering talent? Reach out to our global team and let's start the conversation.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 max-w-6xl mx-auto">
        
        {/* Left Side: Contact Info */}
        <div className="w-full lg:w-5/12 space-y-8" data-aos="fade-right">
          <div>
            <h3 className="text-3xl font-black text-white mb-6">Global <span className="gradient-text">Reach</span>, Local <span className="gradient-text">Expertise</span></h3>
            <p className="text-blue-200/60 leading-relaxed mb-6">
              We operate across 5 countries and serve 38+ US states. Whether you need AI solutions, enterprise software, or specialized IT talent, our global team is ready to deliver.
            </p>
            <div className="flex gap-4 mb-10">
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex-1 text-center backdrop-blur-sm">
                <p className="text-2xl font-black text-cyan-400">24/7</p>
                <p className="text-xs text-blue-200/70 uppercase tracking-wider font-bold mt-1">Support</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex-1 text-center backdrop-blur-sm">
                <p className="text-2xl font-black text-indigo-400">&lt; 2hr</p>
                <p className="text-xs text-blue-200/70 uppercase tracking-wider font-bold mt-1">Response</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {contactDetails.map((item, i) => (
              <div key={i} className="group flex items-start gap-5 p-5 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-colors shadow-lg">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner border border-white/10">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-[16px] font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-blue-200/70 text-[13px] mb-2">{item.address}</p>
                  <a href={`mailto:${item.email}`} className="text-cyan-400 hover:text-cyan-300 text-[13px] font-semibold transition-colors flex items-center gap-2">
                    ✉ {item.email}
                  </a>
                  {item.phone && (
                    <a href={`tel:${item.phone}`} className="text-cyan-400 hover:text-cyan-300 text-[13px] font-semibold transition-colors flex items-center gap-2 mt-1">
                      📞 {item.phone}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full lg:w-7/12" data-aos="fade-left">
          <form
            className="rounded-3xl p-8 sm:p-10 space-y-8 relative overflow-hidden"
            style={{background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(20px)'}}
          >
            {/* Form Background Accent */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
              
              <div className="flex flex-col md:flex-row gap-8 mb-8">
                <div className="w-full md:w-1/2 group">
                  <label className="text-[11px] font-bold text-blue-300/50 uppercase tracking-widest mb-2 block group-focus-within:text-cyan-400 transition-colors">Your Name</label>
                  <input type="text" placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 focus:bg-white/10 transition-all placeholder-white/20 text-sm"
                  />
                </div>
                <div className="w-full md:w-1/2 group">
                  <label className="text-[11px] font-bold text-blue-300/50 uppercase tracking-widest mb-2 block group-focus-within:text-cyan-400 transition-colors">Email Address</label>
                  <input type="email" placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 focus:bg-white/10 transition-all placeholder-white/20 text-sm"
                  />
                </div>
              </div>
              
              <div className="group mb-8">
                <label className="text-[11px] font-bold text-blue-300/50 uppercase tracking-widest mb-2 block group-focus-within:text-cyan-400 transition-colors">Subject</label>
                <input type="text" placeholder="How can we help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 focus:bg-white/10 transition-all placeholder-white/20 text-sm"
                />
              </div>
              
              <div className="group mb-10">
                <label className="text-[11px] font-bold text-blue-300/50 uppercase tracking-widest mb-2 block group-focus-within:text-cyan-400 transition-colors">Message</label>
                <textarea placeholder="Tell us about your project..." rows="5"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 focus:bg-white/10 transition-all placeholder-white/20 text-sm resize-none"
                ></textarea>
              </div>
              
              <button type="submit"
                className="w-full sm:w-auto px-12 py-4 rounded-xl font-bold text-white text-[13px] tracking-widest uppercase hover:-translate-y-1 transition-all duration-300 shadow-xl flex items-center justify-center gap-3 group"
                style={{background:'linear-gradient(135deg,#6366f1,#06b6d4)', boxShadow:'0 8px 30px rgba(99,102,241,0.25)'}}>
                <span>Send Message</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  </section>
);

export default ContactForm;
