import { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import WorkCard from '@/src/components/WorkCard';
import WhoWeAre from '@/src/components/WhoWeAre';
import SplitButton from '@/src/components/SplitButton';
import Testimonials from '@/src/components/Testimonials';

import { siteContent } from '@/src/data/content';
import stats from '@/src/data/stats.json';
import projects from '@/src/data/projects.json';
import posts from '@/src/data/posts.json';

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);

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
          <div className="flex items-center justify-center gap-4 text-xs md:text-sm font-bold tracking-[0.3em] uppercase text-gray-500">
            <span>Performance</span>
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span>Intuition</span>
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span>Impact</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 max-w-3xl text-center"
        >
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed mb-10">
            {siteContent.home.subHero}
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link
              to="/work"
              className="group bg-primary text-background px-10 py-5 rounded-full text-lg font-bold flex items-center gap-3 hover:scale-105 transition-transform"
            >
              View The Browsi Gallery
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Background Accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-primary/5 blur-[120px] rounded-full" />
        </div>
      </section>

      {/* Who We Are Section */}
      <WhoWeAre />

      {/* Stats Section */}
      <section className="py-20 px-6 bg-surface/30 relative group">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-baseline gap-4 mb-4">
              <h2 className="text-7xl md:text-9xl font-extrabold text-primary tracking-tighter">{stats.performance.value}</h2>
              <p className="text-2xl md:text-3xl font-bold tracking-tight">PERFORMANCE</p>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md mb-12">
              "Browsi doesn't just build websites; they engineer digital foundations. 
              Our performance metrics didn't just improve—they transformed."
            </p>
            
            <div className="grid grid-cols-2 gap-12 border-t border-white/5 pt-12">
              <div>
                <p className="text-4xl font-extrabold text-white mb-2">{stats.established.value}</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stats.established.label}</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-white mb-2">{stats.launches.value}</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stats.launches.label}</p>
              </div>
            </div>

            <div className="mt-16 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-surface-light border border-white/10" />
              <div>
                <p className="font-bold">Sarah Jenkins</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">CEO, Aura Fashion</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-surface">
            <img 
              src="https://picsum.photos/seed/kinetic/800/800" 
              alt="Kinetic Design" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-8 left-8 right-8 p-6 glass-card opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest mb-2">ROI Insight</p>
              <p className="text-xs text-gray-300 leading-relaxed">{stats.roi_benchmark}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-primary text-sm font-bold uppercase tracking-[0.4em] mb-12">Our Capabilities</p>
          <div className="flex flex-wrap gap-x-12 gap-y-8">
            {siteContent.services.modules.map((service) => (
              <Link 
                key={service.id} 
                to={`/services/${service.id}`}
                className="group relative"
              >
                <h3 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-gray-800 group-hover:text-white transition-all duration-500 cursor-pointer flex items-start gap-4">
                  {service.title}
                  <ArrowUpRight className="w-8 h-8 md:w-12 md:h-12 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 group-hover:-translate-y-2 transition-all duration-500 text-primary" />
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            {/* Left Column */}
            <div className="space-y-24">
              <WorkCard 
                title={projects[0].name} 
                client={projects[0].name} 
                year={projects[0].year}
                image={projects[0].image}
                description={projects[0].description}
                tags={projects[0].tags}
                impact={projects[0].impact}
                url={projects[0].url}
              />
              <WorkCard 
                title={projects[1].name} 
                client={projects[1].name} 
                year={projects[1].year}
                image={projects[1].image}
                description={projects[1].description}
                tags={projects[1].tags}
                impact={projects[1].impact}
                url={projects[1].url}
              />
            </div>

            {/* Right Column */}
            <div className="space-y-24 md:pt-64">
              <div className="hidden md:block mb-32">
                <div className="flex items-center gap-2 text-sm font-bold text-white mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  The Browsi Gallery
                </div>
                <h2 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-[0.9]">
                  Take a look at<br />our projects
                </h2>
              </div>

              <WorkCard 
                title={projects[2].name} 
                client={projects[2].name} 
                year={projects[2].year}
                image={projects[2].image}
                description={projects[2].description}
                tags={projects[2].tags}
                impact={projects[2].impact}
                url={projects[2].url}
                showBadge
              />
              
              <div className="pt-12">
                <Link to="/work" className="flex items-center gap-2 text-primary font-bold group text-xl">
                  View The Browsi Gallery <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Scroll Marquee Section */}
      <Link 
        to="/contact" 
        className="block bg-background border-y border-white/5 py-20 overflow-hidden group relative"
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
                  <span className="text-6xl md:text-[8vw] font-bold tracking-tighter text-white">
                    Ready to start browsing your future?
                  </span>
                  <div className="w-12 h-12 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ArrowUpRight className="w-6 h-6 md:w-12 md:h-12 text-background stroke-[3]" />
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
                  <span className="text-6xl md:text-[8vw] font-medium tracking-tighter text-white">
                    Ready to start browsing your future?
                  </span>
                  <div className="w-12 h-12 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ArrowUpRight className="w-6 h-6 md:w-12 md:h-12 text-background stroke-[3]" />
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
                  <span className="text-6xl md:text-[8vw] font-bold tracking-tighter text-white">
                    Let's talk.
                  </span>
                  <div className="w-12 h-12 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ArrowUpRight className="w-6 h-6 md:w-12 md:h-12 text-background stroke-[3]" />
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
                  <span className="text-6xl md:text-[8vw] font-bold tracking-tighter text-white">
                    Let's talk.
                  </span>
                  <div className="w-12 h-12 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ArrowUpRight className="w-6 h-6 md:w-12 md:h-12 text-background stroke-[3]" />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </Link>

      {/* Testimonials Section */}
      // <Testimonials />

      {/* Blog Section */}
      <section className="py-20 px-6 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Header Content */}
            <div className="lg:w-1/3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-white mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  Blog
                </div>
                <h2 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-[0.9] mb-12">
                  The latest from our design studio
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
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </button>
                <button 
                  onClick={() => scroll('right')}
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <ArrowRight className="w-5 h-5 text-white" />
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
                    <Link to={`/blog/${post.slug}`} className="block">
                      <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-8">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm text-gray-400 font-medium">
                          <div className="w-1 h-1 rounded-full bg-primary" />
                          {post.readTime}
                        </div>
                        <h3 className="text-3xl font-bold tracking-tight leading-tight group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-400 line-clamp-2 text-lg">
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
      </section>
    </div>
  );
}
