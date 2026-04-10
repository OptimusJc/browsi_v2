import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Mail } from 'lucide-react';
import posts from '@/src/data/posts.json';

const categories = ['All', 'Development', 'Design', 'Digital Strategy', 'AI Trends'];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  const featuredPost = posts[0];
  const remainingPosts = filteredPosts.filter(p => p.slug !== featuredPost.slug);

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-bold uppercase tracking-[0.4em] mb-6"
          >
            Thought Leadership
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[12vw] md:text-[8vw] 2xl:text-[6vw] font-extrabold tracking-tighter leading-none mb-12"
          >
            THE BLOG<span className="text-primary">.</span>
          </motion.h1>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-4 items-center border-y border-white/5 py-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? 'bg-primary text-background' 
                    : 'bg-surface text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {/* Featured Post */}
        {activeCategory === 'All' && (
          <section className="mb-32">
            <Link to={`/blog/${featuredPost.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-[16/9] lg:aspect-square rounded-[3rem] overflow-hidden bg-surface">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-8">
                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-primary">
                  <span>{featuredPost.category}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-gray-500">{featuredPost.date}</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-xl text-gray-400 leading-relaxed max-w-xl">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-3 text-white font-bold group-hover:gap-5 transition-all">
                  Read Article <ArrowRight className="w-5 h-5 text-primary" />
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
          {remainingPosts.map((post, index) => (
            <React.Fragment key={post.slug}>
              {/* Newsletter Bar Interstitial */}
              {index === 2 && (
                <div className="col-span-full py-20 px-12 bg-primary rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-12 my-12">
                  <div className="max-w-md">
                    <h3 className="text-3xl md:text-4xl font-extrabold text-background tracking-tighter mb-4">Stay Informed.</h3>
                    <p className="text-background/80 font-medium">Get the latest insights on 2026 digital trends delivered to your inbox.</p>
                  </div>
                  <div className="flex-grow max-w-md w-full relative">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="w-full bg-background/10 border border-background/20 rounded-full py-5 px-8 text-background placeholder:text-background/50 focus:outline-none focus:border-background/50"
                    />
                    <button className="absolute right-2 top-2 bottom-2 bg-background text-primary px-6 rounded-full font-bold hover:scale-105 transition-transform">
                      Join
                    </button>
                  </div>
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={index % 3 === 1 ? "lg:mt-20" : ""}
              >
                <Link to={`/blog/${post.slug}`} className="group block">
                  <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-surface mb-8">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                      <span className="text-primary">{post.category}</span>
                      <div className="w-1 h-1 rounded-full bg-gray-700" />
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight leading-tight group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </motion.div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
