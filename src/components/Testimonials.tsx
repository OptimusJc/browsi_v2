import { motion } from 'motion/react';
import { Quote, Star, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import testimonials from '@/src/data/testimonials.json';

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <p className="text-primary text-sm font-bold uppercase tracking-[0.4em] mb-6">Social Proof</p>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9]">
              VOICES OF THE<br />ECOSYSTEM<span className="text-primary">.</span>
            </h2>
          </div>
          <p className="text-gray-400 text-lg max-w-xs leading-relaxed">
            Real impact measured through the lens of our partners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="glass-card p-10 flex flex-col justify-between group hover:bg-white/5 transition-all duration-500 border-white/5"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <Quote className="w-10 h-10 text-primary/40 group-hover:text-primary transition-colors duration-500" />
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-xl 2xl:text-2xl font-medium leading-relaxed text-gray-200 mb-12">
                  "{testimonial.quote}"
                </blockquote>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-surface border border-white/10">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">{testimonial.title}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <Link 
                    to={testimonial.projectUrl} 
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary hover:text-white transition-colors"
                  >
                    Verified Project <ExternalLink className="w-3 h-3" />
                  </Link>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600">
                    Performance Verified
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
