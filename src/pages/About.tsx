import { motion } from 'motion/react';
import { siteContent } from '@/src/data/content';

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
          <h1 className="text-7xl md:text-[10vw] font-extrabold tracking-tighter leading-none">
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
              {siteContent.about.philosophy}
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-extrabold mb-2">14+</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold mb-2">250+</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Projects Delivered</p>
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

        <section className="py-20 border-y border-white/5 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { val: '14+', label: 'Years' },
            { val: '250+', label: 'Projects' },
            { val: '42', label: 'Awards' },
            { val: '12', label: 'Countries' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-5xl md:text-7xl font-extrabold text-primary tracking-tighter mb-2">{stat.val}</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stat.label}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
