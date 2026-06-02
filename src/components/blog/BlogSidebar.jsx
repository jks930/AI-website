import React from 'react';

const BlogSidebar = ({ searchQuery, setSearchQuery }) => (
  <div className="w-full lg:w-1/3 space-y-10" data-aos="fade-left">

    {/* Search */}
    <div className="rounded-full overflow-hidden flex" style={{background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.12)', backdropFilter:'blur(12px)'}}>
      <input type="text" placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-6 py-4 bg-transparent outline-none text-white text-[15px] placeholder-blue-300/40"
      />
      <button className="px-6 text-blue-300/60 hover:text-cyan-400 transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
    </div>

    {/* Don't Miss */}
    <div className="rounded-2xl p-6" style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(12px)'}}>
      <h3 className="text-lg font-bold text-white mb-4 pb-2 relative border-b border-white/10">
        Don't Miss
        <span className="absolute bottom-0 left-0 w-12 h-[2px] rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
      </h3>
      <div className="flex items-center gap-4 group cursor-pointer">
        <div className="w-24 h-16 rounded-xl overflow-hidden flex-shrink-0">
          <img src="https://images.unsplash.com/photo-1589254065878-42c9da997008?w=300&q=80"
            alt="Recent post"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 opacity-80"
          />
        </div>
        <div>
          <h4 className="text-[14px] font-bold text-white group-hover:text-cyan-300 transition-colors leading-tight mb-1">
            The Future of AI in Business Operations
          </h4>
          <span className="text-[11px] text-blue-300/50 uppercase tracking-wider">April 14, 2023</span>
        </div>
      </div>
    </div>
  </div>
);

export default BlogSidebar;
