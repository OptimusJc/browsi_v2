import { motion } from 'motion/react';
import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone, Mail, MapPin, Hash, Star, Send, Linkedin, Twitter, Instagram, Github } from 'lucide-react';
import SplitButton from './SplitButton';
import { siteContent } from '@/src/data/content';

export default function Footer() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [email, setEmail] = useState("");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter logic would go here
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <footer className="bg-background pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      {/* Social Sidebar - Floating on the left */}
      <div className="hidden lg:flex flex-col gap-4 absolute left-6 top-32">
        {[
          { icon: Linkedin, label: 'LinkedIn' },
          { icon: Twitter, label: 'X' },
          { icon: Instagram, label: 'Instagram' },
          { icon: Github, label: 'Github' }
        ].map((social) => (
          <a
            key={social.label}
            href="#"
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-background transition-all group"
          >
            <span className="sr-only">{social.label}</span>
            <social.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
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
            {/* Column 2: Navigation */}
            <div>
              <h4 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-8">Explore</h4>
              <ul className="space-y-4 text-gray-300 font-medium">
                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li>
                  <Link to="/work" className="flex items-center gap-2 hover:text-primary transition-colors">
                    Work <span className="bg-primary text-background text-[10px] px-1.5 py-0.5 rounded-full font-black">NEW</span>
                  </Link>
                </li>
                <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
                <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Column 3: Services Deep-Links */}
            <div>
              <h4 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-8">Services</h4>
              <ul className="space-y-4 text-gray-300 font-medium">
                {siteContent.services.modules.map((service) => (
                  <li key={service.id}>
                    <Link to={`/services/${service.id}`} className="hover:text-primary transition-colors">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Connect */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-8">Connect</h4>
              <div className="space-y-8">
                <div className="flex gap-4">
                  {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                    <a key={i} href="#" className="text-gray-400 hover:text-primary transition-colors">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-4">Stay ahead of the curve.</p>
                  <form onSubmit={handleNewsletterSubmit} className="relative">
                    <input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                      required
                    />
                    <button 
                      type="submit"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-background hover:scale-110 transition-transform"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand & Mission (Integrated above the huge text) */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div className="max-w-md">
            <div className="text-3xl font-black tracking-tighter mb-4">Browsi<span className="text-primary">.</span></div>
            <p className="text-gray-400 font-medium leading-relaxed">
              Engineering the future of how the world browses.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:items-end text-gray-400 text-sm font-medium">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary" />
              <span>{siteContent.contact.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{siteContent.contact.location}</span>
            </div>
          </div>
        </div>

        {/* Floating Badge with Eyes */}
        <div className="absolute -top-16 right-0 z-40 w-40 h-40 hidden md:block">
          <div className="relative w-full h-full flex items-center justify-center">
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
        <div className="mb-20 overflow-hidden">
          <h2 className="text-[14vw] font-extrabold tracking-tighter leading-none text-white whitespace-nowrap">
            Crafting since 2021
          </h2>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-wrap justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <div className="flex items-center gap-8">
            <span className="text-white text-lg font-black tracking-tighter">Browsi</span>
            <span>{`© ${new Date().getFullYear()} Browsi Agency`}</span>
            <span className="hidden md:inline">Company Reg Number 10539058</span>
          </div>
          <div className="flex items-center gap-8">
            <span>Global Web Engineering</span>
            <span>All Rights Reserved</span>
            <div className="flex gap-4">
              <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

