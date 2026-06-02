import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  const navLinks = [
    { name: 'Home',     path: '/' },
    { name: 'About',    path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'FAQ',      path: '/faq' },
    { name: 'Blog',     path: '/blog' },
    { name: 'Contact',  path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'pt-4 px-4 sm:px-8' : ''
      }`}
    >
      <div className={`mx-auto transition-all duration-500 ${
        isScrolled 
          ? 'max-w-[1200px] bg-gradient-to-r from-indigo-500/95 to-cyan-500/95 backdrop-blur-2xl shadow-[0_8px_32px_rgba(99,102,241,0.4)] border border-white/20 rounded-full py-3 px-6 sm:px-8' 
          : 'max-w-[1440px] bg-transparent py-5 px-6 sm:px-10 lg:px-12 xl:px-16'
      }`}>
        <div className="flex justify-between items-center">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 group relative">
            <div className={`absolute inset-0 blur-xl transition-opacity duration-500 rounded-full ${isScrolled ? 'bg-cyan-200 opacity-20 group-hover:opacity-60' : 'bg-transparent opacity-0'}`}></div>
            <img src={isScrolled ? "/images/logooo.png" : "/images/logooo.png"} alt="Ariva Infotech" className={`${isScrolled ? 'h-10 md:h-12' : 'h-16 md:h-20'} w-auto relative z-10 transition-all duration-300 drop-shadow-md`} />
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-4 py-2 text-[13px] font-semibold uppercase tracking-wider rounded-full transition-all duration-300 group overflow-hidden ${
                  isActive(link.path)
                    ? 'text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                
                {/* Background Hover Glow */}
                <span className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full ${isScrolled ? 'bg-cyan-50' : 'bg-white/5'}`}></span>
                
                {/* Underline Indicator */}
                <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] rounded-full transition-all duration-300 ${
                  isActive(link.path) 
                    ? 'w-1/2 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]'
                    : `w-0 group-hover:w-1/2 opacity-0 group-hover:opacity-100 bg-white`
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* ── Desktop CTA ── */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact"
              className={`relative px-7 py-2.5 rounded-full font-bold text-[13px] tracking-wide shadow-lg group overflow-hidden transition-all duration-300 hover:-translate-y-0.5 ${
                isScrolled 
                  ? 'bg-white text-indigo-600 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                  : 'text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]'
              }`}
              style={isScrolled ? {} : {background:'linear-gradient(135deg,#6366f1,#06b6d4)'}}>
              <span className={`absolute inset-0 bg-gradient-to-r from-transparent ${isScrolled ? 'via-indigo-600/10' : 'via-white/20'} to-transparent -translate-x-full group-hover:animate-shimmer`}></span>
              <span className="relative z-10">Get Started</span>
            </Link>
          </div>

          {/* ── Mobile Menu Button ── */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex lg:hidden p-2 rounded-xl transition-colors relative group text-white hover:bg-white/10"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity bg-white/5"></div>
            {isOpen ? <X className="h-6 w-6 relative z-10" /> : <Menu className="h-6 w-6 relative z-10" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100 mt-2' : 'max-h-0 opacity-0 mt-0'}`}>
        <div className="bg-slate-950/95 backdrop-blur-2xl border border-cyan-500/10 shadow-xl rounded-2xl mx-4 overflow-hidden">
          <div className="px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-[14px] font-semibold transition-colors ${
                  isActive(link.path)
                    ? 'text-cyan-300 bg-white/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 pb-2">
              <Link to="/contact" onClick={() => setIsOpen(false)}
                className="block text-center px-6 py-3 rounded-full font-bold text-white text-[14px] shadow-lg"
                style={{background:'linear-gradient(135deg,#6366f1,#06b6d4)'}}>
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
