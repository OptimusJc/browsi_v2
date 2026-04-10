import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { siteContent } from '@/src/data/content';

export default function Contact() {
  const { cta, email, location } = siteContent.contact;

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
                <p className="text-3xl font-bold hover:text-primary transition-colors cursor-pointer">{email}</p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Call Us</h4>
                <p className="text-3xl font-bold hover:text-primary transition-colors cursor-pointer">+1 (234) 567-890</p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Visit Us</h4>
                <p className="text-xl font-medium text-gray-300">
                  {location}
                </p>
              </div>
            </div>

            <div className="pt-12 flex gap-8">
              {['New York', 'London', 'Tokyo'].map((city) => (
                <div key={city}>
                  <p className="text-sm font-bold">{city}</p>
                  <p className="text-xs text-gray-500">Local Time: 09:41 AM</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-surface-light border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-surface-light border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Service Interest</label>
                <select className="w-full bg-surface-light border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors appearance-none">
                  <option>E-Commerce / Shopify</option>
                  <option>Branding / Identity</option>
                  <option>3D / Motion Design</option>
                  <option>Web Development</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Project Details</label>
                <textarea 
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full bg-surface-light border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <button className="w-full bg-primary text-background py-6 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform">
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
