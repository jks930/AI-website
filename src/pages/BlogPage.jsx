import React, { useEffect, useState } from 'react';
import BlogList from '../components/blog/BlogList';
import BlogSidebar from '../components/blog/BlogSidebar';

const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="flex-grow pb-24">
      {/* Blog Hero Section */}
      <section className="pt-32 md:pt-40 pb-12 relative overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-900/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
          <div className="text-center" data-aos="fade-up">
            <span className="label-pill mb-4" style={{background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.3)',color:'#a5b4fc'}}>Our Blog</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 mt-4 tracking-tight">
              Insights & <span className="gradient-text">Innovations</span>
            </h1>
            <p className="text-blue-200/70 text-[16px] leading-relaxed max-w-2xl mx-auto">
              Explore our latest thoughts, tutorials, and insights on Enterprise AI, Machine Learning, and the future of digital transformation.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 mt-10">
        <div className="flex flex-col lg:flex-row gap-12">
          <BlogList searchQuery={searchQuery} />
          <BlogSidebar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        </div>
      </div>
    </main>
  );
};

export default BlogPage;
