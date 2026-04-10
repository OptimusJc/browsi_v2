import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { siteContent } from '@/src/data/content';
import { Link } from 'react-router-dom';

export default function Services() {
  const { main, modules, standards } = siteContent.services;

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32">
          <p className="text-primary text-sm font-bold uppercase tracking-[0.4em] mb-6">{main.title}</p>
          <h1 className="text-[12vw] md:text-[8vw] 2xl:text-[6vw] font-extrabold tracking-tighter leading-none mb-12">
            THE<br />CAPABILITIES<span className="text-primary">.</span>
          </h1>
          
          <div className="flex flex-wrap gap-4">
            {['Full-Stack Dev', 'UI/UX Design', 'E-commerce', 'SEO Performance', 'Headless CMS', 'Digital Strategy'].map((tag) => (
              <span key={tag} className="px-6 py-2 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-gray-400">
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-40">
          {modules.map((module) => (
            <Link 
              key={module.id} 
              to={`/services/${module.id}`}
              className="group space-y-8 glass-card hover:bg-white/5 transition-colors"
            >
              <div className="flex justify-between items-start">
                <h2 className="text-3xl font-extrabold tracking-tight text-primary">{module.title}</h2>
                <ArrowRight className="w-6 h-6 text-gray-500 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-lg text-gray-400 leading-relaxed">
                {module.description}
              </p>
              <ul className="space-y-3">
                {module.features.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-300 font-medium text-sm">
                    <CheckCircle2 className="text-primary w-4 h-4" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <span className="text-sm font-bold text-primary group-hover:underline">Learn more</span>
              </div>
            </Link>
          ))}
        </div>

        <section className="mb-40">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-center mb-24">
            STANDARDS WE<br /><span className="text-primary italic">LIVE BY.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {standards.map((step, i) => (
              <div key={step.title} className="glass-card">
                <div className="text-primary font-bold mb-6">0{i + 1}</div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20 bg-primary rounded-[4rem] text-background px-12 text-center">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8">READY TO BUILD?</h2>
          <p className="text-xl md:text-2xl font-bold mb-12 opacity-80">Let's discuss your next digital expansion.</p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <Link to="/contact" className="bg-background text-white px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform inline-block">
              Get in Touch
            </Link>
            <Link to="/work" className="border-2 border-background text-background px-12 py-5 rounded-full font-bold text-lg hover:bg-background hover:text-white transition-colors inline-block">
              Our Work
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
