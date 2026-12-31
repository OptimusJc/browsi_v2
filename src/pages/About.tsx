import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="mb-32">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-bold uppercase tracking-[0.4em] mb-6"
          >
            Established 2021
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[10vw] md:text-[7vw] 2xl:text-[6vw] font-extrabold tracking-tighter leading-[0.9] max-w-5xl"
          >
            ENGINEERING HIGH-PERFORMANCE DIGITAL PRODUCTS SINCE 2021.
          </motion.h1>
        </header>

        {/* SME Focus Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-40">
          <div className="lg:col-span-5">
            <h2 className="text-primary text-xs font-bold uppercase tracking-widest mb-6">The SME Focus</h2>
            <p className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
              We specialize in scaling Small and Medium Enterprises (SMEs) through custom architecture.
            </p>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
              We don't use templates. We build the high-performance foundations your business needs to grow. Every line of code is written with scalability and speed as the primary objectives.
            </p>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-40 items-center">
          <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-surface">
            <img 
              src="https://picsum.photos/seed/invisible/1000/1000" 
              alt="Invisible Tech" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-12">
            <div>
              <h2 className="text-primary text-xs font-bold uppercase tracking-widest mb-6">The Browsi Philosophy</h2>
              <h3 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] mb-8">
                Browsing should be <span className="text-primary italic">effortless.</span>
              </h3>
              <p className="text-2xl text-gray-400 leading-relaxed">
                That's why we build <span className="text-white font-bold">Invisible Tech</span>—code that works so well you don't notice it. We remove the friction between your brand and your users.
              </p>
            </div>
            
            <div className="pt-8">
              <div className="flex items-center gap-4 p-8 bg-surface rounded-3xl border border-white/5">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  "Speed is not a feature; it is a requirement for modern survival."
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
