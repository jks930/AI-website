import React from 'react';
import { Link } from 'react-router-dom';
import { blogData } from '../../data/blogData';

const BlogList = ({ searchQuery = '' }) => {
  const filteredBlogs = blogData.filter(post => {
    const q = searchQuery.toLowerCase();
    return post.title.toLowerCase().includes(q) || 
           post.excerpt.toLowerCase().includes(q) ||
           post.author.toLowerCase().includes(q);
  });

  return (
    <div className="w-full lg:w-2/3">
      {filteredBlogs.length === 0 ? (
        <div className="text-center py-20 text-blue-200/60 font-medium">
          No articles found matching "{searchQuery}"
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredBlogs.map((post) => (
            <div key={post.id}
          className="rounded-2xl overflow-hidden card-lift group flex flex-col"
          style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(12px)'}}
          data-aos="fade-up">
          <div className="overflow-hidden h-56 relative bg-slate-900">
            <img src={post.image} alt={post.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80' }} // Fallback if b1-b6 missing
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-80" />
          </div>
          <div className="p-6 flex flex-col flex-grow">
            <div className="flex flex-wrap items-center text-cyan-300/70 text-[11px] uppercase font-bold tracking-widest mb-4 gap-3">
              <span>By {post.author}</span><span className="w-1 h-1 rounded-full bg-white/20"></span>
              <span>{post.date}</span><span className="w-1 h-1 rounded-full bg-white/20"></span>
              <span>{post.comments} Comments</span>
            </div>
            
            <Link to={`/blog/${post.id}`}>
              <h3 className="text-[20px] font-extrabold text-white mb-3 hover:text-cyan-400 transition-colors leading-[1.3]">
                {post.title}
              </h3>
            </Link>
            
            <p className="text-blue-100/70 text-[14px] leading-relaxed mb-8 flex-grow">
              {post.excerpt}
            </p>
            
            <div>
              <Link to={`/blog/${post.id}`}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-white text-[12px] font-bold uppercase tracking-widest rounded-full transition-transform hover:-translate-y-1 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]"
                style={{background:'linear-gradient(135deg,#06b6d4,#6366f1)'}}>
                READ DETAILS
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogList;
