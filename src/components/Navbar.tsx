import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { Menu, X, Sun, ArrowUpRight, ChevronDown } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import SplitButton from './SplitButton';

const navLinks = [
  { name: 'Services', path: '/services', hasDropdown: true },
  { name: 'Gallery', path: '/work' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

const services = [
  {
    title: "Custom Web Development",
    desc: "Building high-performance, scalable code.",
    path: "/services/custom-web-development"
  },
  {
    title: "UI/UX Design",
    desc: "Creating intuitive, beautiful user interfaces.",
    path: "/services/ui-ux-design"
  },
  {
    title: "E-commerce Solutions",
    desc: "Optimizing seamless online shopping experiences.",
    path: "/services/ecommerce-solutions"
  },
  {
    title: "SEO & Performance Optimization",
    desc: "Boosting rankings and load speeds.",
    path: "/services/seo-performance"
  },
  {
    title: "Digital Strategy & Consultation",
    desc: "Aligning technology with business goals.",
    path: "/services/digital-strategy"
  }
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleScroll();
    handleResize();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
        className="w-full flex justify-center"
      >
        <motion.nav
          initial={{ 
            borderRadius: '0px', 
            backgroundColor: 'rgba(26, 26, 26, 0.5)',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: '0px 0px 1px 0px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}
          animate={{
            backgroundColor: isScrolled ? 'rgba(26, 26, 26, 0.9)' : 'rgba(26, 26, 26, 0.5)',
            padding: isScrolled ? (isMobile ? '12px 16px' : '8px') : '16px',
            width: isScrolled ? (isMobile ? '92vw' : '70vw') : '100%',
            // maxWidth: isScrolled ? '1200px' : '100%',
            borderRadius: isScrolled ? '9999px' : '0px',
            borderColor: isScrolled ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.1)',
            borderWidth: isScrolled ? '1px' : '0px 0px 1px 0px',
            boxShadow: isScrolled ? '0 30px 60px rgba(0,0,0,0.5)' : '0 20px 50px rgba(0,0,0,0.3)',
            y: isScrolled ? 10 : 0,
            scale: isScrolled ? 0.98 : 1,
          }}
          transition={{ 
            type: 'spring', 
            stiffness: 120, 
            damping: 20,
            mass: 0.8,
          }}
          className="pointer-events-auto flex items-center relative backdrop-blur-2xl border-white/10"
        >
          {/* Logo Group - Left Column */}
          <div className="flex-1 flex-shrink-0 flex justify-start items-center">
            <motion.div 
              animate={{ 
                paddingLeft: isScrolled ? (isMobile ? '4px' : '12px') : (isMobile ? '8px' : '32px')
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 22, mass: 0.8 }}
              className="flex items-center"
            >
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white/5 border border-white/5 rounded-full px-4 md:px-6 py-2 md:py-2.5 flex items-center whitespace-nowrap backdrop-blur-md hover:bg-white/10 transition-colors duration-500"
              >
                <Link to="/" className="text-xl md:text-2xl font-extrabold tracking-tighter flex-shrink-0">
                  Browsi<span className="text-primary">.</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Desktop Nav Links - Center Column */}
          <div className="flex-none flex-shrink-0 flex justify-center items-center">
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="hidden md:flex items-center bg-white/5 border border-white/5 rounded-full p-1.5 z-10 backdrop-blur-md"
            >
              {navLinks.map((link) => (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredPath(link.path);
                    link.hasDropdown && setIsServicesOpen(true);
                  }}
                  onMouseLeave={() => {
                    setHoveredPath(null);
                    link.hasDropdown && setIsServicesOpen(false);
                  }}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      "relative text-sm font-bold flex items-center gap-1.5 px-5 py-2.5 rounded-full whitespace-nowrap transition-colors duration-500",
                      location.pathname === link.path ? "text-white" : "text-gray-400 hover:text-white"
                    )}
                  >
                    <AnimatePresence>
                      {hoveredPath === link.path && (
                        <motion.div
                          layoutId="hover-pill"
                          className="absolute inset-0 bg-white/5 rounded-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                        />
                      )}
                    </AnimatePresence>
                    
                    {location.pathname === link.path && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.2)] rounded-full"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    <motion.span 
                      animate={{ 
                        scale: hoveredPath === link.path ? 1.05 : 1,
                        color: (hoveredPath === link.path || location.pathname === link.path) ? '#ffffff' : '#9ca3af'
                      }}
                      className="relative z-10"
                    >
                      {link.name}
                    </motion.span>
                  </Link>

                  {/* Mega Menu Dropdown */}
                  <AnimatePresence>
                    {link.hasDropdown && isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: 10, scale: 0.95, filter: 'blur(10px)' }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-[600px]"
                      >
                        <div className="bg-surface/95 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-6 shadow-[0_40px_100px_rgba(0,0,0,0.7)] relative overflow-hidden max-h-[80vh] overflow-y-auto custom-scrollbar">
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-surface border-t border-l border-white/10 rotate-45" />
                          
                          <div className="grid grid-cols-5 gap-6">
                            <div className="col-span-3 space-y-0.5">
                              {services.map((service) => (
                                <Link
                                  key={service.title}
                                  to={service.path}
                                  className={cn(
                                    "group block p-3 rounded-xl transition-all duration-300",
                                    location.pathname === service.path ? "bg-white/5" : "hover:bg-white/5"
                                  )}
                                >
                                  <div className="flex items-center justify-between mb-0.5">
                                    <h4 className={cn(
                                      "font-bold text-sm transition-colors",
                                      location.pathname === service.path ? "text-primary" : "text-white group-hover:text-primary"
                                    )}>
                                      {service.title}
                                    </h4>
                                    <ArrowUpRight className={cn(
                                      "w-3.5 h-3.5 transition-all",
                                      location.pathname === service.path ? "text-primary opacity-100 translate-x-0" : "text-gray-500 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0"
                                    )} />
                                  </div>
                                  <p className="text-[11px] text-gray-500 leading-tight">
                                    {service.desc}
                                  </p>
                                </Link>
                              ))}
                            </div>

                            <div className="col-span-2">
                              <div className="bg-white/5 rounded-2xl p-5 h-full flex flex-col">
                                <h4 className="font-bold text-sm text-white mb-1.5">View all Services</h4>
                                <p className="text-[11px] text-gray-500 leading-relaxed mb-4">
                                  We don't stop there, check out all the services we offer here at Noir
                                </p>
                                <div className="mt-auto relative aspect-square rounded-xl overflow-hidden">
                                  <img 
                                    src="https://picsum.photos/seed/service-noir/400/400" 
                                    alt="Services" 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </div>

          {/* CTA & Dark Mode - Right Column */}
          <div className="flex-1 flex-shrink-0 flex justify-end items-center">
            {/* Desktop CTA */}
            <motion.div 
              animate={{ 
                paddingRight: isScrolled ? (isMobile ? '4px' : '12px') : (isMobile ? '8px' : '32px')
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 22, mass: 0.8 }}
              className="flex items-center"
            >
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="flex items-center bg-white/5 border border-white/5 rounded-full p-1 md:p-1.5 whitespace-nowrap backdrop-blur-md hover:bg-white/10 transition-colors duration-500"
              >
                <button className="text-gray-400 hover:text-white transition-colors p-2 md:p-2.5 rounded-full hover:bg-white/5">
                  <Sun className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </button>
                <div className="hidden md:block">
                  <SplitButton text="Start a project" to="/contact" />
                </div>
                <div className="md:hidden">
                  <button 
                    className="text-white p-2" 
                    onClick={() => setIsOpen(!isOpen)}
                  >
                    {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.nav>
      </motion.div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, scale: 0.95, filter: 'blur(10px)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="md:hidden fixed top-24 left-4 right-4 bg-surface/95 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 flex flex-col gap-6 shadow-[0_40px_100px_rgba(0,0,0,0.8)] pointer-events-auto max-h-[85vh] overflow-y-auto custom-scrollbar z-[60]"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <div key={link.path} className="flex flex-col gap-2">
                  <Link
                    to={link.path}
                    onClick={() => !link.hasDropdown && setIsOpen(false)}
                    className={cn(
                      "text-2xl font-black flex items-center justify-between transition-colors",
                      location.pathname === link.path ? "text-primary" : "text-white hover:text-primary"
                    )}
                  >
                    {link.name}
                    {link.hasDropdown && (
                      <ChevronDown className={cn("w-5 h-5 transition-transform", isServicesOpen ? "rotate-180" : "")} onClick={(e) => {
                        e.preventDefault();
                        setIsServicesOpen(!isServicesOpen);
                      }} />
                    )}
                  </Link>
                  
                  {link.hasDropdown && isServicesOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="flex flex-col gap-3 pl-4 border-l border-white/10 mt-2"
                    >
                      {services.map((service) => (
                        <Link
                          key={service.title}
                          to={service.path}
                          onClick={() => setIsOpen(false)}
                          className="flex flex-col"
                        >
                          <span className={cn(
                            "text-sm font-bold transition-colors",
                            location.pathname === service.path ? "text-primary" : "text-white"
                          )}>{service.title}</span>
                          <span className="text-[10px] text-gray-500">{service.desc}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 pt-6 border-t border-white/10 flex flex-col gap-4">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-white text-black px-6 py-4 rounded-full text-center font-black text-lg hover:bg-primary hover:text-background transition-colors"
              >
                Start a Project
              </Link>
              <div className="flex items-center justify-between px-4">
                <span className="text-gray-500 text-sm font-medium">Dark Mode</span>
                <button className="bg-white/5 p-3 rounded-full border border-white/10">
                  <Sun className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


