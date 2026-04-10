import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { siteContent } from '@/src/data/content';
import { CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { Accordion } from '@/src/components/Accordion';
import SplitButton from '@/src/components/SplitButton';
import faqsDataRaw from '@/src/data/faqs.json';

interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const faqsData = faqsDataRaw as FAQItem[];

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const service = siteContent.services.modules.find((m) => m.id === id);

  const getRelevantFaqs = () => {
    if (!id) return [];
    
    const categoryMap: Record<string, string> = {
      'custom-web-development': 'Tech',
      'ui-ux-design': 'Design',
      'ecommerce-solutions': 'Strategy',
      'seo-performance': 'Tech',
      'digital-strategy': 'Strategy'
    };

    const targetCategory = categoryMap[id];
    const categoryFaqs = faqsData.filter(faq => faq.category === targetCategory);
    const generalFaqs = faqsData.filter(faq => faq.category === 'General');
    
    // Combine prioritizing category-specific, then fill with General up to 4
    return [...categoryFaqs, ...generalFaqs].slice(0, 4);
  };

  const serviceFaqs = getRelevantFaqs();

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

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <Link 
          to="/services" 
          className="group flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-white transition-colors mb-20"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </Link>

        <header className="mb-32">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-bold uppercase tracking-[0.4em] mb-6"
          >
            {service.subtitle}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[12vw] md:text-[8vw] 2xl:text-[6vw] font-extrabold tracking-tighter leading-none mb-12"
          >
            {service.title.toUpperCase()}<span className="text-primary">.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl text-gray-400 max-w-4xl leading-relaxed"
          >
            {service.description}
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-40">
          <div className="space-y-12">
            <h2 className="text-4xl font-extrabold tracking-tight">What we deliver</h2>
            <ul className="space-y-6">
              {service.features.map((feature, i) => (
                <motion.li 
                  key={feature} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 text-xl text-gray-300 font-medium"
                >
                  <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                  {feature}
                </motion.li>
              ))}
            </ul>

            {service.insight && (
              <div className="mt-20 p-8 bg-primary/5 border border-primary/20 rounded-[2rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <ArrowRight className="w-20 h-20 -rotate-45" />
                </div>
                <h4 className="text-primary text-xs font-bold uppercase tracking-widest mb-4">Expert Insight 2026</h4>
                <p className="text-xl font-bold text-white leading-relaxed relative z-10">
                  "{service.insight}"
                </p>
              </div>
            )}
          </div>
          <div className="glass-card flex flex-col justify-center items-center text-center p-12">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-8">
              <ArrowRight className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Ready to start?</h3>
            <p className="text-gray-400 mb-8">Let's discuss how {service.title} can elevate your brand.</p>
            <Link 
              to="/contact" 
              className="bg-primary text-background px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform"
            >
              {service.cta}
            </Link>
          </div>
        </div>

        {/* Standards Section */}
        <section className="py-20 border-t border-white/5">
          <h2 className="text-4xl font-extrabold tracking-tight mb-20 text-center">Standards we live by</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteContent.services.standards.map((standard) => (
              <div key={standard.title} className="glass-card p-8">
                <h3 className="text-xl font-bold mb-4 text-primary">{standard.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{standard.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        {serviceFaqs.length > 0 && (
          <section className="py-20 border-t border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
              <div>
                <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] mb-12">
                  The answers to<br />your questions.
                </h2>
                <SplitButton 
                  text="Get in touch" 
                  to="/contact" 
                  size="lg"
                  className="w-fit"
                />
              </div>
              <div className="w-full">
                <Accordion items={serviceFaqs} />
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
