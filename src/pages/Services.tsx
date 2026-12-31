import { ArrowRight } from 'lucide-react';
import { siteContent } from '@/src/data/content';
import { Link } from 'react-router-dom';

export default function Services() {
  const { main, modules, standards } = siteContent.services;

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <p className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-6">{main.title}</p>
          <h1 className="text-[12vw] md:text-[8vw] 2xl:text-[6vw] font-extrabold tracking-tighter leading-none mb-8">
            WHAT WE DO<span className="text-primary">.</span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl leading-relaxed">{main.description}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {modules.map((module) => (
            <Link
              key={module.id}
              to={`/services/${module.id}`}
              className="group glass-card hover:bg-overlay/5 transition-colors flex flex-col"
            >
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-accent mb-4">{module.title}</h2>
              <p className="text-lg text-foreground font-medium leading-snug mb-6">{module.headline}</p>
              <ul className="space-y-2 list-disc pl-5 marker:text-tertiary text-neutral-400 mb-8">
                {module.deliverables.map(({ title }) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
              <span className="mt-auto flex items-center gap-2 text-sm font-bold text-accent group-hover:underline">
                See what you get
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}

          <Link
            to="/contact"
            className="group rounded-3xl p-8 bg-linear-to-br from-primary to-secondary text-on-primary flex flex-col"
          >
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-4">Not sure which one you need?</h2>
            <p className="text-lg font-medium leading-snug mb-8">
              Tell us the problem in your own words. We will suggest where to start.
            </p>
            <span className="mt-auto flex items-center gap-2 text-sm font-bold group-hover:underline">
              Ask us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>

        <section>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-12">In everything we build</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {standards.map((standard) => (
              <div key={standard.title} className="glass-card">
                <h3 className="text-xl font-bold mb-3">{standard.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{standard.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
