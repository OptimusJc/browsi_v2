import { useParams, Link } from 'react-router-dom';
import { siteContent } from '@/src/data/content';
import projects from '@/src/data/projects.json';
import { CheckCircle2, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Accordion } from '@/src/components/Accordion';
import SplitButton from '@/src/components/SplitButton';

const sectionHeading = 'text-3xl md:text-5xl font-extrabold tracking-tighter mb-10';

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const service = siteContent.services.modules.find((m) => m.id === id);

  if (!service) {
    return (
      <div className="py-40 px-6 text-center">
        <h1 className="text-4xl font-bold mb-8">Service not found</h1>
        <Link to="/services" className="text-primary font-bold hover:underline">
          Back to all services
        </Link>
      </div>
    );
  }

  const contactLink = `/contact?service=${service.id}`;
  const pastWork = projects.filter((project) => project.service === service.id);

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto space-y-24 md:space-y-32">
        <header>
          <Link
            to="/services"
            className="group flex w-fit items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            All services
          </Link>
          <h1 className="text-primary text-lg md:text-xl font-bold mb-6">{service.title}</h1>
          <p className="text-4xl md:text-7xl font-extrabold tracking-tighter leading-[1.05] max-w-5xl mb-8">
            {service.headline}
          </p>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed mb-10">{service.description}</p>
          <SplitButton text={service.cta} to={contactLink} size="lg" className="w-fit" />
        </header>

        <section>
          <h2 className={sectionHeading}>This is for you if</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {service.goodFitIf.map((sign) => (
              <li key={sign} className="flex gap-4 text-lg text-gray-300 leading-relaxed">
                <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0 mt-0.5" />
                {sign}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={sectionHeading}>What you can get</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.deliverables.map((item) => (
              <div key={item.title} className="glass-card">
                <h3 className="text-xl md:text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-lg text-gray-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={sectionHeading}>How it works</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {service.steps.map((step, i) => (
              <li key={step.title} className="border-t border-white/20 pt-6">
                <div className="text-primary font-bold mb-3">{i + 1}</div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {pastWork.length > 0 && (
          <section>
            <h2 className={sectionHeading}>Work we have done</h2>
            <ul className="border-b border-white/10">
              {pastWork.map((project) => (
                <li key={project.name} className="border-t border-white/10">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[1fr_auto] md:grid-cols-[1fr_2fr_auto] gap-x-8 gap-y-2 items-center py-6"
                  >
                    <span className="text-xl font-bold group-hover:text-primary transition-colors">{project.name}</span>
                    <span className="text-gray-400 leading-relaxed row-start-2 col-span-2 md:row-start-1 md:col-span-1 md:col-start-2">
                      {project.description}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-primary row-start-1 col-start-2 md:col-start-3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className={sectionHeading}>Common questions</h2>
            <p className="text-lg text-gray-400 leading-relaxed mb-8 max-w-md">
              Have a different question? Send it to us and we will answer in plain language.
            </p>
            <SplitButton text={service.cta} to={contactLink} size="lg" className="w-fit" />
          </div>
          {/* The key closes any open answer when the visitor moves to another service. */}
          <Accordion key={service.id} items={service.faqs} />
        </section>
      </div>
    </div>
  );
}
