import { Mail, MessageCircle, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Accordion } from '@/src/components/Accordion';
import ContactForm from '@/src/components/ContactForm';
import { siteContent } from '@/src/data/content';

const sectionHeading = 'text-3xl md:text-5xl font-extrabold tracking-tighter mb-10';
const contactRow = 'group flex items-center gap-4 rounded-2xl p-3 -mx-3 hover:bg-overlay/5 transition-colors';
const contactIcon = 'w-11 h-11 rounded-full bg-primary/10 text-accent flex items-center justify-center flex-shrink-0';

export default function Contact() {
  const { headline, intro, email, location, whatsapp, nextSteps, faqs } = siteContent.contact;
  // Service pages link here with ?service=<id> so the right service is already selected.
  const [params] = useSearchParams();
  const service = params.get('service') ?? '';
  const phone = whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d{3})$/, '+$1 $2 $3 $4');

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto space-y-24 md:space-y-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1] mb-6">{headline}</h1>
            <p className="text-xl text-neutral-400 leading-relaxed mb-10">{intro}</p>

            <h2 className="text-lg font-bold mb-3">Or reach us directly</h2>
            <ul>
              {whatsapp && (
                <>
                  <li>
                    <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className={contactRow}>
                      <span className={contactIcon}><MessageCircle className="w-5 h-5" /></span>
                      <span>
                        <span className="block text-sm text-neutral-400">WhatsApp</span>
                        <span className="block text-lg font-bold group-hover:text-accent transition-colors">{phone}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href={`tel:+${whatsapp}`} className={contactRow}>
                      <span className={contactIcon}><Phone className="w-5 h-5" /></span>
                      <span>
                        <span className="block text-sm text-neutral-400">Call</span>
                        <span className="block text-lg font-bold group-hover:text-accent transition-colors">{phone}</span>
                      </span>
                    </a>
                  </li>
                </>
              )}
              <li>
                <a href={`mailto:${email}`} className={contactRow}>
                  <span className={contactIcon}><Mail className="w-5 h-5" /></span>
                  <span className="min-w-0">
                    <span className="block text-sm text-neutral-400">Email</span>
                    <span className="block text-lg font-bold break-words group-hover:text-accent transition-colors">{email}</span>
                  </span>
                </a>
              </li>
            </ul>
            <p className="text-neutral-400 mt-6">We are based in {location}.</p>
          </div>

          <div className="lg:col-span-7 bg-surface border border-overlay/5 rounded-3xl p-6 md:p-10">
            <ContactForm key={service} initialService={service} />
          </div>
        </div>

        <section>
          <h2 className={sectionHeading}>What happens next</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {nextSteps.map((step, i) => (
              <li key={step.title} className="border-t border-overlay/20 pt-6">
                <div className="text-accent font-bold mb-3">{i + 1}</div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-x-16">
          <h2 className={`${sectionHeading} lg:col-span-5`}>Before you write</h2>
          <div className="lg:col-span-7">
            <Accordion items={faqs} />
          </div>
        </section>
      </div>
    </div>
  );
}
