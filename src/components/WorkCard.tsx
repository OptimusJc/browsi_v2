import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface WorkCardProps {
  title: string;
  client: string;
  year: string;
  image: string;
  className?: string;
  showBadge?: boolean;
}

export default function WorkCard({ title, client, year, image, className, showBadge }: WorkCardProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!showBadge) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [showBadge]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group cursor-pointer relative",
        className
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-surface mb-8">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {/* Overlay with large arrow button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/20 backdrop-blur-[2px]">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl"
          >
            <ArrowUpRight className="w-10 h-10 text-background stroke-[3]" />
          </motion.div>
        </div>

        {/* Optional Interactive Badge */}
        {showBadge && (
          <div className="absolute bottom-6 right-6 z-20 w-24 h-24 hidden md:block">
            <div className="relative w-full h-full flex items-center justify-center scale-75 origin-bottom-right">
              {/* Rotating Circular Text */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <defs>
                    <path
                      id="cardCirclePath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text className="text-[8px] font-bold fill-primary uppercase tracking-widest">
                    <textPath xlinkHref="#cardCirclePath">
                      Let's talk websites • Let's talk branding • Let's talk SEO •
                    </textPath>
                  </text>
                </svg>
              </motion.div>

              {/* Eyes in the middle */}
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center gap-1 shadow-xl relative z-10">
                {[1, 2].map((i) => (
                  <div key={i} className="w-3 h-4 bg-white rounded-full relative overflow-hidden">
                    <motion.div 
                      className="absolute w-2 h-2 bg-black rounded-full"
                      animate={{
                        x: (mousePos.x / (typeof window !== 'undefined' ? window.innerWidth : 1) - 0.5) * 6,
                        y: (mousePos.y / (typeof window !== 'undefined' ? window.innerHeight : 1) - 0.5) * 6,
                      }}
                      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-500 uppercase tracking-widest">
          <span>{year}</span>
          <div className="w-1 h-1 rounded-full bg-gray-500" />
          <span>{client}</span>
        </div>
        <h3 className="text-3xl md:text-4xl font-bold tracking-tighter leading-tight group-hover:text-primary transition-colors">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}
