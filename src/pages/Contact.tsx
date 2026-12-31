import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import { siteContent } from '@/src/data/content';

export default function Contact() {
  const { cta, email, location, whatsapp } = siteContent.contact;
  // Service pages link here with ?service=<id> so the right service is already selected.
  const [params] = useSearchParams();
  const chosen = siteContent.services.modules.find((s) => s.id === params.get('service'));
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Service: ${data.get('service')}`,
      '',
      `${data.get('details')}`,
    ].join('\n');

    if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    } else {
      const subject = `Website enquiry: ${data.get('service')}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.replace(/\r?\n/g, '\r\n'))}`;
    }
    setOpened(true);
  };

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32">
          <p className="text-primary text-sm font-bold uppercase tracking-[0.4em] mb-6">Get in Touch</p>
          <h1 className="text-[12vw] md:text-[8vw] 2xl:text-[6vw] font-extrabold tracking-tighter leading-none">
            {cta.toUpperCase()}
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <p className="text-2xl text-gray-400 leading-relaxed">
              Whether you're starting a new venture or looking to transform an existing one, 
              we're ready to engineer your intuitive digital future.
            </p>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Email Us</h4>
                <a href={`mailto:${email}`} className="text-xl sm:text-3xl font-bold break-words hover:text-primary transition-colors">{email}</a>
              </div>
              {whatsapp && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Call or WhatsApp</h4>
                  <a href={`tel:+${whatsapp}`} className="text-3xl font-bold hover:text-primary transition-colors">{whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d{3})$/, '+$1 $2 $3 $4')}</a>
                </div>
              )}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Based In</h4>
                <p className="text-xl font-medium text-gray-300">
                  {location}
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                  <input 
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-surface-light border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                  <input 
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-surface-light border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="service" className="text-xs font-bold uppercase tracking-widest text-gray-500">Service Interest</label>
                <select id="service" name="service" defaultValue={chosen?.title} className="w-full bg-surface-light border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors appearance-none">
                  {siteContent.services.modules.map((service) => (
                    <option key={service.id}>{service.title}</option>
                  ))}
                  <option>Not sure yet</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="details" className="text-xs font-bold uppercase tracking-widest text-gray-500">Project Details</label>
                <textarea
                  id="details"
                  name="details"
                  required
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full bg-surface-light border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <button type="submit" className="w-full bg-primary text-background py-6 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform">
                {whatsapp ? 'Send on WhatsApp' : 'Send by Email'}
                <Send className="w-5 h-5" />
              </button>
              <p role="status" className="text-sm text-gray-400 text-center">
                {opened && `Your message is ready in ${whatsapp ? 'WhatsApp' : 'your email app'}. Press send there to reach us. `}
                {opened && <>Nothing opened? Email <a href={`mailto:${email}`} className="text-primary">{email}</a>.</>}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
