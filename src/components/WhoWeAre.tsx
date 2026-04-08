import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SplitButton from './SplitButton';
import { useRef, useState, useEffect } from 'react';

const clientLogos = [
  { name: 'L\'OCCITANE', logo: 'L\'OCCITANE' },
  { name: 'THE COUTURE CLUB', logo: 'THE COUTURE CLUB' },
  { name: 'GARY NEVILLE', logo: 'GARY NEVILLE' },
  { name: 'B&M', logo: 'B&M' },
  { name: 'AURA', logo: 'AURA' },
  { name: 'NEXUS', logo: 'NEXUS' },
  { name: 'SYNTHETIX', logo: 'SYNTHETIX' },
  { name: 'VANTAGE', logo: 'VANTAGE' },
];

export default function WhoWeAre() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="py-40 px-6 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
          {/* Left Side Label */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
              Who are we?
            </div>
          </div>

          {/* Right Side Content */}
          <div className="lg:col-span-8">
            <h2 className="text-4xl md:text-6xl lg:text-4xl font-bold leading-[1.1] tracking-tight mb-12">
              Browsi is a modern web development agency that engineers the way the world browses. We turn passive browsing into active engagement through performance, intuition, and impact.
            </h2>

            <div className="flex flex-wrap items-center gap-8">
              <SplitButton text="About Browsi" to="/about" size="sm" />
              
              <Link 
                to="/team" 
                className="group flex items-center gap-2 text-base font-bold hover:text-primary transition-colors"
              >
                Meet the Team
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Client Logos Infinite Scroll */}
        <div className="relative mt-20 overflow-hidden py-10 border-y border-white/5">
          <motion.div 
            className="flex items-center gap-24 whitespace-nowrap w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {[...clientLogos, ...clientLogos].map((client, i) => (
              <div 
                key={`${client.name}-${i}`}
                className="text-2xl md:text-4xl font-black tracking-widest opacity-20 hover:opacity-100 hover:text-primary transition-all duration-500 cursor-default grayscale hover:grayscale-0"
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
