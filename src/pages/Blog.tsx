import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PostImage from '@/src/components/PostImage';
import { getCategories, getPosts, type Category, type Post } from '@/src/lib/blog';

export default function Blog() {
  const [categories, setCategories] = useState<Category[]>([]);
  // undefined shows every category
  const [activeCategory, setActiveCategory] = useState<number>();
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState<Post[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // The filter is optional, so the articles still show if this fails.
    getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    let current = true;
    setStatus('loading');
    getPosts(page, activeCategory)
      .then((result) => {
        if (!current) return;
        setPosts((previous) => (page === 1 ? result.posts : [...previous, ...result.posts]));
        setHasMore(result.hasMore);
        setStatus('ready');
      })
      .catch(() => current && setStatus('error'));
    return () => {
      current = false;
    };
  }, [page, activeCategory, attempt]);

  const selectCategory = (id?: number) => {
    if (id === activeCategory) return;
    setActiveCategory(id);
    setPage(1);
    setPosts([]);
    setHasMore(false);
  };

  const featuredPost = activeCategory === undefined ? posts[0] : undefined;
  const remainingPosts = featuredPost ? posts.slice(1) : posts;

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-6"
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
          <div className="flex flex-wrap gap-4 items-center border-y border-overlay/5 py-8">
            {[{ id: undefined, name: 'All' }, ...categories].map((cat) => (
              <button
                key={cat.id ?? 'all'}
                onClick={() => selectCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  activeCategory === cat.id
                    ? 'bg-primary text-on-primary' 
                    : 'bg-surface text-neutral-400 hover:text-foreground'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </header>

        {/* Featured Post */}
        {featuredPost && (
          <section className="mb-32">
            <Link to={`/blog/${featuredPost.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center p-4 md:p-6 rounded-[2.5rem] md:rounded-[3rem] border border-overlay/35 hover:border-accent transition-colors">
              <div className="relative aspect-[16/9] lg:aspect-square rounded-[1.5rem] overflow-hidden bg-surface">
                <PostImage post={featuredPost} className="grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
              </div>
              <div className="space-y-8 px-2 pb-4 lg:py-4 lg:pr-6">
                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-accent">
                  <span>{featuredPost.category}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-neutral-400">{featuredPost.date}</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] group-hover:text-accent transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-xl text-neutral-400 leading-relaxed max-w-xl">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-3 text-foreground font-bold group-hover:gap-5 transition-all">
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
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={index % 3 === 1 ? "lg:mt-20" : ""}
              >
                <Link to={`/blog/${post.slug}`} className="group block h-full p-4 rounded-[2.5rem] border border-overlay/35 hover:border-accent transition-colors">
                  <div className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-surface mb-6">
                    <PostImage post={post} className="grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                  </div>
                  <div className="space-y-4 px-2 pb-4">
                    <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                      <span className="text-accent">{post.category}</span>
                      <div className="w-1 h-1 rounded-full bg-neutral-700" />
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight leading-tight group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-neutral-400 text-sm line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </motion.div>
            </React.Fragment>
          ))}
        </div>

        {/* Loading, empty and error messages */}
        <div className="mt-20 text-center text-lg text-neutral-400" aria-live="polite">
          {status === 'loading' && <p>Loading articles…</p>}
          {status === 'ready' && posts.length === 0 && <p>No articles here yet. Please check back soon.</p>}
          {status === 'error' && (
            <>
              <p className="mb-6">The articles could not be loaded.</p>
              <button
                onClick={() => setAttempt((n) => n + 1)}
                className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold"
              >
                Try again
              </button>
            </>
          )}
          {status === 'ready' && hasMore && (
            <button
              onClick={() => setPage((n) => n + 1)}
              className="bg-surface text-foreground px-8 py-3 rounded-full font-bold hover:bg-surface-light transition-colors"
            >
              Load more articles
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
