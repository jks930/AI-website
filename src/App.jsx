import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailsPage from './pages/ServiceDetailsPage';
import FaqPage from './pages/FaqPage';
import BlogPage from './pages/BlogPage';
import BlogDetailsPage from './pages/BlogDetailsPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import CookiesPage from './pages/CookiesPage';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// Global particle canvas rendered once, behind everything
const GlobalParticles = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const NUM = 80;
    const particles = Array.from({ length: NUM }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2 + 0.5,
      a: Math.random() * 0.5 + 0.15,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139,92,246,${p.a})`;
        ctx.fill();
        particles.slice(i + 1).forEach(q => {
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(99,102,241,${0.22 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: false, mirror: true, easing: 'ease-out-cubic', offset: 50 });
  }, []);

  return (
    <Router>
      <ScrollToTop />

      {/* ── Global Background ── */}
      <div className="fixed inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 35%, #1e3a8a 70%, #0c4a6e 100%)'
        }}
      />

      {/* Grid lines overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05]"
        style={{
          zIndex: 0,
          backgroundImage: 'linear-gradient(rgba(99,102,241,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.9) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Animated glow orbs */}
      <div className="fixed top-[10%] -left-60 w-[700px] h-[700px] bg-indigo-600/20 rounded-full blur-[130px] pointer-events-none animate-pulse-glow" style={{ zIndex: 0 }} />
      <div className="fixed bottom-[15%] -right-60 w-[800px] h-[800px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" style={{ zIndex: 0, animationDelay: '2.5s' }} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-700/10 rounded-full blur-[160px] pointer-events-none" style={{ zIndex: 0 }} />

      {/* Particle canvas */}
      <GlobalParticles />

      {/* Page content */}
      <div className="relative flex flex-col min-h-screen font-sans antialiased overflow-x-hidden" style={{ zIndex: 1, color: '#e2e8f0' }}>
        <Header />
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/about"   element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:id" element={<ServiceDetailsPage />} />
          <Route path="/faq"     element={<FaqPage />} />
          <Route path="/blog"    element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogDetailsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/cookies" element={<CookiesPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
