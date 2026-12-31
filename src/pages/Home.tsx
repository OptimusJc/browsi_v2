import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhoWeAre from '@/src/components/WhoWeAre';
import SplitButton from '@/src/components/SplitButton';

import { siteContent } from '@/src/data/content';
import PostImage from '@/src/components/PostImage';
import { getPosts, type Post } from '@/src/lib/blog';

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // The blog section stays hidden if there are no articles or they fail to load.
    getPosts()
      .then((result) => setPosts(result.posts.slice(0, 6)))
      .catch(() => {});
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = window.innerWidth < 768 ? clientWidth * 0.8 : 432; // 400px card + 32px gap
      const scrollTo = direction === 'left' 
        ? scrollLeft - scrollAmount 
        : scrollLeft + scrollAmount;
      
      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 lg:pt-32 2xl:pt-16 px-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center z-10 max-w-5xl xl:max-w-7xl"
        >
          <h1 className="text-[12vw] md:text-[8vw] 2xl:text-[6vw] font-extrabold tracking-tighter leading-[1] mb-8">
            {siteContent.home.hero.toUpperCase()}
          </h1>
          <div className="flex items-center justify-center gap-4 text-xs md:text-sm font-bold tracking-[0.3em] uppercase text-neutral-400">
            <span>Websites</span>
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span>Stores</span>
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span>Systems</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 max-w-3xl text-center"
        >
          <p className="text-xl md:text-2xl text-neutral-400 leading-relaxed mb-10">
            {siteContent.home.subHero}
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link
              to="/services"
              className="group bg-primary text-on-primary px-10 py-5 rounded-full text-lg font-bold flex items-center gap-3 hover:scale-105 transition-transform"
            >
              See our services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Background Accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-secondary/10 blur-[120px] rounded-full" />
        </div>
      </section>

      {/* Who We Are Section */}
      <WhoWeAre />

      {/* Capabilities Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-12">What we do</p>
          <div className="flex flex-wrap gap-x-12 gap-y-8">
            {siteContent.services.modules.map((service) => (
              <Link 
                key={service.id} 
                to={`/services/${service.id}`}
                className="group relative"
              >
                <h3 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-neutral-500 group-hover:text-foreground transition-all duration-500 cursor-pointer flex items-start gap-4">
                  {service.title}
                  <ArrowUpRight className="w-8 h-8 md:w-12 md:h-12 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 group-hover:-translate-y-2 transition-all duration-500 text-primary" />
                </h3>
                <p className="mt-2 text-lg text-neutral-400">{service.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Infinite Scroll Marquee Section */}
      <Link 
        to="/contact" 
        className="block bg-background border-y border-overlay/5 py-20 overflow-hidden group relative"
      >
        <div className="flex flex-col gap-4 md:gap-8">
          {/* Row 1: Left to Right */}
          <div className="flex whitespace-nowrap">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear"
              }}
              className="flex items-center gap-8 pr-8"
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-8">
                  <span className="text-6xl md:text-[8vw] font-bold tracking-tighter text-foreground">
                    Need a website, store or system?
                  </span>
                  <div className="w-12 h-12 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ArrowUpRight className="w-6 h-6 md:w-12 md:h-12 text-on-primary stroke-[3]" />
                  </div>
                </div>
              ))}
            </motion.div>
            
            {/* Duplicate for seamless loop */}
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear"
              }}
              className="flex items-center gap-8 pr-8"
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-8">
                  <span className="text-6xl md:text-[8vw] font-medium tracking-tighter text-foreground">
                    Need a website, store or system?
                  </span>
                  <div className="w-12 h-12 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ArrowUpRight className="w-6 h-6 md:w-12 md:h-12 text-on-primary stroke-[3]" />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Right to Left (Offset) */}
          <div className="flex whitespace-nowrap">
            <motion.div
              animate={{ x: [-1000, 0] }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear"
              }}
              className="flex items-center gap-8 pr-8"
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-8">
                  <span className="text-6xl md:text-[8vw] font-bold tracking-tighter text-foreground">
                    Let's talk.
                  </span>
                  <div className="w-12 h-12 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ArrowUpRight className="w-6 h-6 md:w-12 md:h-12 text-on-primary stroke-[3]" />
                  </div>
                </div>
              ))}
            </motion.div>
            
            {/* Duplicate for seamless loop */}
            <motion.div
              animate={{ x: [-1000, 0] }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear"
              }}
              className="flex items-center gap-8 pr-8"
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-8">
                  <span className="text-6xl md:text-[8vw] font-bold tracking-tighter text-foreground">
                    Let's talk.
                  </span>
                  <div className="w-12 h-12 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ArrowUpRight className="w-6 h-6 md:w-12 md:h-12 text-on-primary stroke-[3]" />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </Link>

      {/* Blog Section */}
      {posts.length > 0 && <section className="py-20 px-6 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Header Content */}
            <div className="lg:w-1/3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-foreground mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-foreground" />
                  Blog
                </div>
                <h2 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-[0.9] mb-12">
                  Articles on web design, speed and AI
                </h2>
                <SplitButton 
                  text="View the blog" 
                  to="/blog" 
                  size="lg"
                  className="w-fit"
                />
              </div>

              {/* Navigation Arrows */}
              <div className="hidden lg:flex gap-4 mt-24">
                <button 
                  onClick={() => scroll('left')}
                  className="w-12 h-12 rounded-full border border-overlay/20 flex items-center justify-center hover:bg-overlay/10 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-foreground" />
                </button>
                <button 
                  onClick={() => scroll('right')}
                  className="w-12 h-12 rounded-full border border-overlay/20 flex items-center justify-center hover:bg-overlay/10 transition-colors"
                >
                  <ArrowRight className="w-5 h-5 text-foreground" />
                </button>
              </div>
            </div>

            {/* Blog Cards Row */}
            <div className="lg:w-2/3">
              <div 
                ref={scrollRef}
                className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide no-scrollbar scroll-smooth"
              >
                {posts.map((post, index) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex-shrink-0 w-[85vw] md:w-[400px] group cursor-pointer"
                  >
                    <Link to={`/blog/${post.slug}`} className="block h-full p-4 rounded-[2.5rem] border border-overlay/35 hover:border-accent transition-colors">
                      <div className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-surface mb-6">
                        <PostImage post={post} className="grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                      </div>
                      <div className="space-y-4 px-2 pb-4">
                        <div className="flex items-center gap-2 text-sm text-neutral-400 font-medium">
                          <div className="w-1 h-1 rounded-full bg-primary" />
                          {post.readTime}
                        </div>
                        <h3 className="text-3xl font-bold tracking-tight leading-tight group-hover:text-accent transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-neutral-400 line-clamp-2 text-lg">
                          {post.excerpt}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>}
    </div>
  );
}
