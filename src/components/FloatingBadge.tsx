import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import React, { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';

export default function FloatingBadge() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();

  // Show badge after 600px of scroll
  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      const footerElement = document.querySelector('footer');
      if (footerElement) {
        const footerTop = footerElement.getBoundingClientRect().top + window.scrollY;
        const threshold = 600; // After hero
        
        // Visible if scrolled past threshold AND not yet reached the footer
        // We want it to disappear when the footer starts coming into view
        const isPastHero = latest > threshold;
        const isBeforeFooter = latest + window.innerHeight < footerTop + 100;
        
        setIsVisible(isPastHero && isBeforeFooter);
      }
    });
    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // On the contact page the badge would sit on top of the form.
  if (pathname === '/contact') return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: -45 }}
      animate={{ 
        opacity: isVisible ? 1 : 0, 
        scale: isVisible ? 1 : 0,
        rotate: isVisible ? 0 : -45
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-12 right-12 z-[100] w-32 h-32 pointer-events-none md:pointer-events-auto"
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Rotating Circular Text */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <defs>
              <path
                id="floatingCirclePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              />
            </defs>
            <text className="text-[9px] font-black fill-primary uppercase tracking-widest">
              <textPath xlinkHref="#floatingCirclePath">
                Let's talk websites • Let's talk branding • Let's talk SEO •
              </textPath>
            </text>
          </svg>
        </motion.div>

        {/* Eyes in the middle */}
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center gap-1.5 shadow-2xl relative z-10">
          {[1, 2].map((i) => (
            <div key={i} className="w-4 h-6 bg-white rounded-full relative overflow-hidden">
              <motion.div 
                className="absolute w-2.5 h-2.5 bg-black rounded-full"
                animate={{
                  x: (mousePos.x / (typeof window !== 'undefined' ? window.innerWidth : 1) - 0.5) * 10,
                  y: (mousePos.y / (typeof window !== 'undefined' ? window.innerHeight : 1) - 0.5) * 10,
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 15 }}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
