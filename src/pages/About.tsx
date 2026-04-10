import { motion } from 'motion/react';

const team = [
  { name: 'Julian Browsi', role: 'Founder / CD', image: 'https://picsum.photos/seed/julian/400/500' },
  { name: 'Elena Vance', role: 'Design Lead', image: 'https://picsum.photos/seed/elena/400/500' },
  { name: 'Marcus Thorne', role: 'Tech Lead', image: 'https://picsum.photos/seed/marcus/400/500' },
];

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

        {/* Measurable Impact Bar */}
        <section className="py-24 border-y border-white/5 mb-40">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
            <div className="space-y-4">
              <p className="text-7xl md:text-8xl font-extrabold text-white tracking-tighter">2021</p>
              <div>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Established</p>
                <p className="text-gray-400 font-medium">5 years of focused SME growth.</p>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-7xl md:text-8xl font-extrabold text-white tracking-tighter">20+</p>
              <div>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Launches</p>
                <p className="text-gray-400 font-medium">Proven delivery across Automotive, Education, and Retail.</p>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-7xl md:text-8xl font-extrabold text-white tracking-tighter">95+</p>
              <div>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Core Web Vitals</p>
                <p className="text-gray-400 font-medium">100% of our projects are optimized for maximum browsing performance.</p>
              </div>
            </div>
          </div>
        </section>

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

        {/* Team Section - Simplified */}
        <section className="mb-20">
          <div className="flex justify-between items-end mb-20">
            <div>
              <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter">The Collective.</h2>
              <p className="text-gray-400 mt-4 text-xl">A global team of engineers and designers.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-surface mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl font-bold">{member.name}</h3>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mt-2">{member.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
