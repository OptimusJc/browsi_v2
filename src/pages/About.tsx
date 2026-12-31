import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectList from '@/src/components/ProjectList';
import SplitButton from '@/src/components/SplitButton';
import { siteContent } from '@/src/data/content';
import projects from '@/src/data/projects.json';

const sectionHeading = 'text-3xl md:text-5xl font-extrabold tracking-tighter';

export default function About() {
  const { headline, intro, facts, why, audiences, principles } = siteContent.about;

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto space-y-24 md:space-y-32">
        <header>
          <h1 className="text-accent text-lg md:text-xl font-bold mb-6">About Browsi</h1>
          <p className="text-5xl md:text-8xl font-extrabold tracking-tighter leading-[1] max-w-5xl mb-8">{headline}</p>
          <p className="text-xl md:text-2xl text-neutral-400 max-w-3xl leading-relaxed mb-16">{intro}</p>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 border-y border-overlay/10 py-8">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-neutral-400 mb-1">{fact.label}</dt>
                <dd className="text-lg md:text-xl font-bold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <h2 className="lg:col-span-5 text-4xl md:text-6xl font-extrabold tracking-tighter leading-[1]">{why.title}</h2>
          <div className="lg:col-span-7 space-y-6 text-lg md:text-xl text-neutral-300 leading-relaxed">
            {why.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className={`${sectionHeading} mb-10`}>Who we work with</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {audiences.map((audience) => (
              <div key={audience.title} className="glass-card md:p-10">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">{audience.title}</h3>
                <p className="text-lg text-neutral-400 leading-relaxed mb-8">{audience.text}</p>
                <ul className="space-y-3">
                  {audience.examples.map((example) => (
                    <li key={example} className="flex gap-3 text-neutral-300">
                      <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0 mt-0.5" />
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={`${sectionHeading} mb-10`}>What you can expect from us</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {principles.map((principle) => (
              <li key={principle.title} className="border-t border-overlay/20 pt-6">
                <h3 className="text-xl font-bold mb-2">{principle.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{principle.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={`${sectionHeading} mb-10`}>Work we have done</h2>
          <ProjectList projects={projects} />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className={`${sectionHeading} mb-6`}>What we can do for you</h2>
            <p className="text-lg text-neutral-400 leading-relaxed mb-8 max-w-md">
              Not sure which one fits? Tell us the problem and we will suggest where to start.
            </p>
            <SplitButton text="Tell us what you need" to="/contact" size="lg" className="w-fit" />
          </div>
          <ul className="lg:col-span-7">
            {siteContent.services.modules.map((service) => (
              <li key={service.id}>
                <Link
                  to={`/services/${service.id}`}
                  className="group flex items-center justify-between gap-6 rounded-2xl px-4 py-5 -mx-4 hover:bg-overlay/5 transition-colors"
                >
                  <span>
                    <span className="block text-xl font-bold mb-1 group-hover:text-accent transition-colors">{service.title}</span>
                    <span className="block text-neutral-400">{service.short}</span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
