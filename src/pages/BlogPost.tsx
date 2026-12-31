import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowLeft, ArrowRight, Clock, Calendar, Tag } from 'lucide-react';
import PostImage from '@/src/components/PostImage';
import { getPost, type Post } from '@/src/lib/blog';

export default function BlogPost() {
  const { slug = '' } = useParams();
  // undefined while loading, null when no article has this address
  const [post, setPost] = useState<Post | null>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    setPost(undefined);
    setFailed(false);
    getPost(slug)
      .then((result) => current && setPost(result))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [slug, attempt]);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  if (post === null) return <Navigate to="/blog" replace />;

  if (!post) {
    return (
      <div className="min-h-screen py-40 px-6 text-center text-lg text-neutral-400" aria-live="polite">
        {failed ? (
          <>
            <p className="mb-6">This article could not be loaded.</p>
            <button
              onClick={() => setAttempt((n) => n + 1)}
              className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold"
            >
              Try again
            </button>
          </>
        ) : (
          <p>Loading article…</p>
        )}
      </div>
    );
  }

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
          "datePublished": post.isoDate,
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
            {post.image && (
              <div className="relative aspect-[21/9] rounded-[3rem] overflow-hidden bg-surface">
                <PostImage post={post} className="" />
              </div>
            )}
          </header>

          {/* Content */}
          <article className="mb-32">
            {post.hasOwnExcerpt && (
              <p className="text-2xl text-neutral-300 font-medium leading-relaxed mb-12 italic border-l-4 border-tertiary pl-8">
                {post.excerpt}
              </p>
            )}
            {/* Sanitized in src/lib/blog.ts */}
            <div className="article-body" dangerouslySetInnerHTML={{ __html: post.html }} />
          </article>

          {/* Browsi Touchpoint CTA */}
          <section className="bg-surface p-12 md:p-20 rounded-[4rem] text-center border border-overlay/5 relative overflow-hidden group">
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
