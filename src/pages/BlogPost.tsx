import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowLeft, ArrowRight, Clock, Calendar, Tag } from 'lucide-react';
import posts from '@/src/data/posts.json';

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find(p => p.slug === slug);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <div className="min-h-screen">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-20 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX }}
      />

      {/* SEO Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": post.title,
          "description": post.excerpt,
          "image": post.image,
          "datePublished": post.date,
          "author": {
            "@type": "Organization",
            "name": "Browsi"
          }
        })}
      </script>

      <div className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link to="/blog" className="inline-flex items-center gap-2 text-neutral-400 hover:text-foreground transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>

          {/* Header */}
          <header className="mb-16">
            <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-accent mb-8">
              <span className="flex items-center gap-2"><Tag className="w-3 h-3" /> {post.category}</span>
              <span className="flex items-center gap-2 text-neutral-400"><Calendar className="w-3 h-3" /> {post.date}</span>
              <span className="flex items-center gap-2 text-neutral-400"><Clock className="w-3 h-3" /> {post.readTime}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] mb-12">
              {post.title}
            </h1>
            <div className="relative aspect-[21/9] rounded-[3rem] overflow-hidden bg-surface">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </header>

          {/* Content */}
          <article className="prose prose-invert prose-xl max-w-none mb-32">
            <p className="text-2xl text-neutral-300 font-medium leading-relaxed mb-12 italic border-l-4 border-tertiary pl-8">
              {post.excerpt}
            </p>
            <div className="text-neutral-400 leading-loose space-y-8">
              {post.content.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>

          {/* Browsi Touchpoint CTA */}
          <section className="bg-surface p-12 md:p-20 rounded-[4rem] text-center border border-white/5 relative overflow-hidden group">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8">
                Ready to modernize your<br />browsing experience?
              </h2>
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-4 bg-primary text-on-primary px-10 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform"
              >
                Let's talk <ArrowRight className="w-6 h-6" />
              </Link>
            </div>
            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-secondary/5 blur-[100px] -z-0 group-hover:bg-secondary/10 transition-colors" />
          </section>
        </div>
      </div>
    </div>
  );
}
