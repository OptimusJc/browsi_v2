import { motion } from 'motion/react';
import { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone, Mail, MapPin, Hash, Star } from 'lucide-react';
import SplitButton from './SplitButton';

export default function Footer() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <footer className="bg-background pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Social Sidebar - Floating on the left */}
      <div className="hidden lg:flex flex-col gap-4 absolute left-6 top-32">
        {['X', 'Github', 'Instagram', 'Behance'].map((social) => (
          <a
            key={social}
            href="#"
            className="w-10 h-10 rounded-full bg-surface-light flex items-center justify-center text-gray-400 hover:bg-primary hover:text-background transition-all"
          >
            <span className="sr-only">{social}</span>
            {/* Placeholder for social icons - using Lucide equivalents where possible */}
            <div className="w-4 h-4 border-2 border-current rounded-sm" />
          </a>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <div>
            <h2 className="text-6xl md:text-7xl font-extrabold tracking-tighter mb-12 leading-tight">
              Do you like<br />what you see?
            </h2>
            <div className="flex flex-wrap items-center gap-8">
              <SplitButton text="Start a project" to="/contact" size="lg" />
              
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">5.0</span>
                  <span className="text-xs text-gray-500">from 69 reviews</span>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-8">Partners</h4>
              <ul className="space-y-4 text-gray-300 font-medium">
                <li><a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Vercel</a></li>
                <li><a href="https://stripe.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Stripe</a></li>
                <li><a href="https://sanity.io" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Sanity.io</a></li>
                <li><a href="https://craftcms.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Craft CMS</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-8">Explore</h4>
              <ul className="space-y-4 text-gray-300 font-medium">
                <li className="hover:text-primary transition-colors cursor-pointer">Home</li>
                <li className="flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                  Work <span className="bg-primary text-background text-[10px] px-1.5 py-0.5 rounded-full font-black">NEW</span>
                </li>
                {['Services', 'Careers', 'Sectors', 'Hex Test', 'Contact'].map((item) => (
                  <li key={item} className="hover:text-primary transition-colors cursor-pointer">{item}</li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-8">Get in touch</h4>
              <ul className="space-y-6 text-gray-300 font-medium">
                <li className="flex items-start gap-3 group cursor-pointer">
                  <Phone className="w-4 h-4 text-gray-500 group-hover:text-primary mt-1" />
                  <span className="group-hover:text-primary transition-colors">01942 894 596</span>
                </li>
                <li className="flex items-start gap-3 group cursor-pointer">
                  <Mail className="w-4 h-4 text-gray-500 group-hover:text-primary mt-1" />
                  <span className="group-hover:text-primary transition-colors">hello@browsi.agency</span>
                </li>
                <li className="flex items-start gap-3 group cursor-pointer">
                  <MapPin className="w-4 h-4 text-gray-500 group-hover:text-primary mt-1" />
                  <span className="group-hover:text-primary transition-colors">
                    MadeByBrowsi<br />
                    1 Browsi Plaza Avenue<br />
                    Creative District<br />
                    Global Reach
                  </span>
                </li>
                <li className="flex items-start gap-3 group cursor-pointer">
                  <Hash className="w-4 h-4 text-gray-500 group-hover:text-primary mt-1" />
                  <span className="group-hover:text-primary transition-colors italic">///topped.little.pirate</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Floating Badge with Eyes */}
        <div className="absolute -top-16 right-0 z-40 w-40 h-40 hidden md:block">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Rotating Circular Text */}
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <defs>
                  <path
                    id="circlePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  />
                </defs>
                <text className="text-[8px] font-bold fill-primary uppercase tracking-widest">
                  <textPath xlinkHref="#circlePath">
                    Let's talk websites • Let's talk branding • Let's talk SEO •
                  </textPath>
                </text>
              </svg>
            </motion.div>

            {/* Eyes in the middle - Stable (no rotation) so they follow mouse correctly */}
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center gap-2 shadow-2xl relative z-10">
              {[1, 2].map((i) => (
                <div key={i} className="w-5 h-7 bg-white rounded-full relative overflow-hidden">
                  <motion.div 
                    className="absolute w-3 h-3 bg-black rounded-full"
                    animate={{
                      x: (mousePos.x / (typeof window !== 'undefined' ? window.innerWidth : 1) - 0.5) * 12,
                      y: (mousePos.y / (typeof window !== 'undefined' ? window.innerHeight : 1) - 0.5) * 12,
                    }}
                    transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Huge Branding Text */}
        <div className="mb-20">
          <h2 className="text-[14vw] font-extrabold tracking-tighter leading-none text-white whitespace-nowrap">
            Crafting since 2010
          </h2>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-wrap justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <div className="flex items-center gap-8">
            <span className="text-white text-lg font-black tracking-tighter">Browsi</span>
            <span>© 2026 Browsi Agency</span>
            <span className="hidden md:inline">Company Reg Number 10539058</span>
          </div>
          <div className="flex items-center gap-8">
            <span>Global Web Engineering</span>
            <span>All Rights Reserved</span>
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

