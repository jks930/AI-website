import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import PageBanner from '../components/layout/PageBanner';
import { blogData } from '../data/blogData';

const BlogDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundPost = blogData.find((p) => p.id === parseInt(id));
    if (foundPost) {
      setPost(foundPost);
    } else {
      // If blog not found, redirect to blog list
      navigate('/blog');
    }
  }, [id, navigate]);

  if (!post) return null;

  return (
    <main className="flex-grow pb-24">
      {/* Blog Details Hero */}
      <section className="pt-32 md:pt-40 pb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-900/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10 text-center" data-aos="fade-up">
          <Link to="/blog" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-bold text-sm tracking-widest uppercase mb-8 transition-transform hover:-translate-x-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Blog
          </Link>
          <br/>
          <span className="label-pill mb-6" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>Article</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 mt-4 tracking-tight max-w-4xl mx-auto leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center justify-center text-cyan-300/80 text-[13px] uppercase font-bold tracking-widest gap-4">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              {post.author}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              {post.date}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              {post.comments} Comments
            </span>
          </div>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-6 sm:px-12 mt-8" data-aos="fade-up">
        {/* Hero Image */}
        <div className="w-full h-[40vh] md:h-[60vh] rounded-3xl overflow-hidden mb-12 shadow-2xl relative border border-white/10 group">
          <div className="absolute inset-0 bg-indigo-500/10 mix-blend-screen group-hover:opacity-0 transition-opacity duration-700 z-10" />
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&q=80' }}
          />
        </div>

        {/* Full Content */}
        <div className="prose prose-lg prose-invert max-w-none">
          <p className="text-xl text-blue-100/90 font-medium leading-relaxed mb-10 border-l-4 border-cyan-500 pl-6 italic">
            {post.excerpt}
          </p>
          
          {post.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-blue-50/70 text-[18px] leading-[1.8] mb-8 font-light tracking-wide">
              {paragraph.trim()}
            </p>
          ))}
        </div>

        {/* Tags / Footer */}
        <footer className="mt-16 pt-8 border-t border-white/10 flex flex-wrap gap-4">
          <span className="px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest border border-cyan-500/20">Artificial Intelligence</span>
          <span className="px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest border border-indigo-500/20">Technology</span>
          <span className="px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold uppercase tracking-widest border border-purple-500/20">Enterprise</span>
        </footer>
      </article>
    </main>
  );
};

export default BlogDetailsPage;
