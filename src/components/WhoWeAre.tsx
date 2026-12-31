import { motion, useScroll, useTransform } from 'motion/react';
import SplitButton from './SplitButton';
import projects from '@/src/data/projects.json';
import { useRef, useState, useEffect } from 'react';

const clientLogos = projects.map(({ name }) => ({ name, logo: name.toUpperCase() }));

export default function WhoWeAre() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="py-20 px-6 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
          {/* Left Side Label */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 text-sm font-bold text-foreground">
              <div className="w-1.5 h-1.5 rounded-full bg-foreground" />
              Who are we?
            </div>
          </div>

          {/* Right Side Content */}
          <div className="lg:col-span-8">
            <h2 className="text-4xl lg:text-4xl font-bold leading-[1.1] tracking-tight mb-12">
              We help small and medium businesses get found online, show what they sell and take orders. For corporates, we build systems that keep requests, documents and approvals in one place.
            </h2>

            <div className="flex flex-wrap items-center gap-8">
              <SplitButton text="About Browsi" to="/about" size="sm" />
            </div>
          </div>
        </div>

        {/* Client Logos Infinite Scroll */}
        <p className="text-neutral-400">Businesses we have worked with</p>
        <div className="relative mt-6 overflow-hidden py-10 border-y border-overlay/5">
          <motion.div 
            className="flex items-center gap-24 whitespace-nowrap w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {[...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos].map((client, i) => (
              <div 
                key={`${client.name}-${i}`}
                className="text-2xl md:text-4xl font-black tracking-widest opacity-60 hover:opacity-100 hover:text-accent transition-all duration-500 cursor-default grayscale hover:grayscale-0"
              >
                {client.logo}
              </div>
            ))}
          </motion.div>
          
          {/* Gradient Overlays for smooth fade */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        </div>
      </div>

    </section>
  );
}
