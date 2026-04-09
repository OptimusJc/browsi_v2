import { motion } from 'motion/react';
import { siteContent } from '@/src/data/content';
import stats from '@/src/data/stats.json';

const team = [
  { name: 'Julian Browsi', role: 'Founder / CD', image: 'https://picsum.photos/seed/julian/400/500' },
  { name: 'Elena Vance', role: 'Design Lead', image: 'https://picsum.photos/seed/elena/400/500' },
  { name: 'Marcus Thorne', role: 'Tech Lead', image: 'https://picsum.photos/seed/marcus/400/500' },
];

export default function About() {
  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32">
          <p className="text-primary text-sm font-bold uppercase tracking-[0.4em] mb-6">Our Story</p>
          <h1 className="text-[12vw] md:text-[8vw] font-extrabold tracking-tighter leading-none">
            CRAFTING<br />SINCE <span className="text-primary">2010.</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-40">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-surface">
            <img 
              src="https://picsum.photos/seed/studio/800/800" 
              alt="Studio" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">
              Our philosophy is built on the belief that a website should be as <span className="text-primary italic">natural to use as breathing.</span>
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed mb-8">
              At Browsi, we measure our success by the milliseconds we save our users and the conversion lift we provide our partners. In a digital economy where attention is the primary currency, we engineer the speed and stability required to capture it.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-extrabold mb-2 text-primary">{stats.performance.value}</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stats.performance.label}</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold mb-2 text-primary">{stats.impact.value}</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stats.impact.label}</p>
              </div>
            </div>
          </div>
        </div>

        <section className="mb-40">
          <div className="flex justify-between items-end mb-20">
            <div>
              <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter">The Browsi Collective.</h2>
              <p className="text-gray-400 mt-4">A global collective of designers, thinkers, and makers.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-surface mb-6">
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

        <section className="py-20 border-y border-white/5 grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative group">
          {[
            stats.performance,
            stats.scale,
            stats.efficiency,
            stats.impact
          ].map((stat) => (
            <div key={stat.label} className="relative">
              <p className="text-5xl md:text-7xl font-extrabold text-primary tracking-tighter mb-2">{stat.value}</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stat.label}</p>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 p-3 bg-surface border border-white/10 rounded-xl text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                {stat.description}
              </div>
            </div>
          ))}
          <div className="col-span-full mt-12 text-[10px] text-gray-500 uppercase tracking-[0.2em] font-medium">
            * {stats.roi_benchmark}
          </div>
        </section>
      </div>
    </div>
  );
}
