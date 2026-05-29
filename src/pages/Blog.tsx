/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Search, ArrowRight, UserCog, Clock, Filter, Sparkles } from 'lucide-react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  const categories = ['All', 'Logistics', 'CSR & Impact', 'Global Compliance'];

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-16 md:space-y-24" id="page-blog-news-layout">
      
      {/* 1. Header Hero Segment */}
      <section className="bg-slate-900 rounded-3xl p-8 md:p-14 text-white relative overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3.5">
          <span className="text-xs uppercase font-mono font-bold text-teal-400 tracking-wider">Research & Trade Briefs</span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight leading-none">News & Perspectives</h1>
          <p className="text-slate-300 text-sm font-light leading-relaxed">
            Stay up to date with deep global supply chain audits, imminent customs regulatory policies, green-freight technological evolutions, and ethical sourcing case reports.
          </p>
        </div>
      </section>

      {/* 2. Blog reading details modal dialogue overlay */}
      <AnimatePresence>
        {readingPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-55 overflow-y-auto"
            onClick={() => setReadingPost(null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 15 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] bg-teal-50 text-teal-800 px-3 py-1 rounded-full font-mono font-bold border border-teal-100 uppercase">{readingPost.category}</span>
                  <span className="text-[10px] text-slate-400 font-mono block mt-1.5">{readingPost.date} — {readingPost.readTime}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setReadingPost(null)}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-medium cursor-pointer"
                >
                  Close Article
                </button>
              </div>

              <div className="space-y-4">
                <h2 className="font-display font-extrabold text-slate-900 text-2xl md:text-3.5xl tracking-tight leading-tight">{readingPost.title}</h2>
                <div className="h-[200px] sm:h-[280px] rounded-2xl overflow-hidden relative shadow-inner bg-slate-150">
                  <img
                    src={readingPost.imageUrl}
                    alt={readingPost.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="text-xs md:text-sm text-slate-600 leading-relaxed font-light space-y-4 pt-2">
                  <p>{readingPost.content}</p>
                  <p className="bg-slate-50 border-l-4 border-l-teal-500 p-4 rounded-r-xl font-mono text-xs text-slate-550 leading-relaxed italic">
                    "Decarbonization, coordinate-level farm verification, and regulatory speed can exist simultaneously when enterprises bypass brokers."
                  </p>
                  <p>In upcoming cohorts, TerraLink will continue expanding decentralized tracing code ledger frameworks deep inside East African tea markets. By enabling automated billings synchronization and priority bio-secure ports slot allocations, we guarantee delivery milestones without compromising labor and environment accountability credentials.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 text-xs font-mono text-slate-450 flex items-center justify-between">
                <span>Written by Broker-Desk Advisor: <strong>{readingPost.author}</strong></span>
                <span className="text-emerald-500 font-bold">Scope 3 Certified Edition</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Filtering & Search Row controls */}
      <section className="bg-white border border-slate-150 p-4 rounded-2xl shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="blog-search-filters">
        <div className="relative flex-1 max-w-sm">
          <input
            type="text"
            placeholder="Search trade topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 bg-slate-50/50 rounded-xl outline-none focus:border-teal-400 focus:bg-white transition"
          />
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 scrollbar-thin">
          <Filter className="h-3.5 w-3.5 text-slate-400 mr-1 flex-shrink-0" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'bg-transparent text-slate-400 hover:text-slate-850'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 4. Filtered Blog posts list grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blog-list-grid">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <div key={post.id} className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col h-full group">
              <div className="h-[180px] bg-slate-100 overflow-hidden relative">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-teal-400 font-mono font-bold uppercase tracking-wider">{post.category}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono font-bold">
                    <span className="flex items-center gap-1"><UserCog className="h-3 w-3" /> {post.author}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                  </div>
                  <h3 className="font-display font-bold text-slate-900 text-sm md:text-base leading-snug group-hover:text-teal-600 transition duration-150">{post.title}</h3>
                  <p className="text-xs font-light text-slate-500 leading-relaxed line-clamp-2">{post.excerpt}</p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setReadingPost(post)}
                    className="text-xs text-teal-600 font-bold hover:text-teal-700 hover:underline cursor-pointer flex items-center gap-1"
                  >
                    Read Compliance Article <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-white border border-slate-150 p-12 rounded-3xl text-center space-y-3">
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-full inline-block text-slate-400">
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-semibold text-slate-800 font-display text-sm">No Sourcing Articles Match Query</h4>
              <p className="text-xs text-slate-550 max-w-sm mx-auto leading-relaxed">Modify your category filters or search queries above to inspect other deep global trade files.</p>
            </div>
          </div>
        )}
      </section>

      {/* Corporate Editorial Newsletter sign-off */}
      <section className="bg-linear-to-r from-teal-50 via-teal-150/20 to-sky-50 rounded-3xl p-6 md:p-8 border border-teal-150/60 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <strong className="text-sm font-display font-semibold text-slate-800 flex items-center gap-1.5">
            <Sparkles className="h-4.5 w-4.5 text-teal-500 animate-pulse" /> Sourcing Newsletter Board
          </strong>
          <p className="text-xs text-slate-550 font-light max-w-md leading-normal">Get automated bulletins directly from our brokerage desk and carbon reforestation registry twice monthly.</p>
        </div>

        <div className="flex gap-2">
          <input
            type="email"
            placeholder="compliance.officer@domain.com"
            className="bg-white border border-slate-205 rounded-xl px-3 py-1.5 text-xs outline-none focus:border-teal-400 w-full sm:w-[220px]"
          />
          <button
            type="button"
            onClick={() => alert("Corporate email locked into newsletters grid. Welcome!")}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 border border-slate-850 rounded-xl text-xs font-mono font-bold text-white cursor-pointer transition flex-shrink-0"
          >
            Join Grid
          </button>
        </div>
      </section>

    </div>
  );
}
