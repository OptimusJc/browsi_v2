import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import SplitButton from './SplitButton';
import { siteContent } from '@/src/data/content';

export default function Footer() {
  return (
    <footer className="bg-background pt-32 pb-12 px-6 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <div>
            <h2 className="text-6xl md:text-7xl font-extrabold tracking-tighter mb-12 leading-tight">
              Do you like<br />what you see?
            </h2>
            <div className="flex flex-wrap items-center gap-8">
              <SplitButton text="Start a project" to="/contact" size="lg" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12">
            {/* Column 2: Navigation */}
            <div>
              <h4 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-8">Explore</h4>
              <ul className="space-y-4 text-gray-300 font-medium">
                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li>
                  <Link to="/work" className="flex items-center gap-2 hover:text-primary transition-colors">
                    Work <span className="bg-primary text-background text-[10px] px-1.5 py-0.5 rounded-full font-black">NEW</span>
                  </Link>
                </li>
                <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
                <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Column 3: Services Deep-Links */}
            <div>
              <h4 className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-8">Services</h4>
              <ul className="space-y-4 text-gray-300 font-medium">
                {siteContent.services.modules.map((service) => (
                  <li key={service.id}>
                    <Link to={`/services/${service.id}`} className="hover:text-primary transition-colors">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Brand & Mission (Integrated above the huge text) */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div className="max-w-md">
            <div className="text-3xl font-black tracking-tighter mb-4">Browsi<span className="text-primary">.</span></div>
            <p className="text-gray-400 font-medium leading-relaxed">
              We build the high-performance foundations your business needs to grow. Every line of code is written with scalability and speed as the primary objectives.
            </p>
            <div className="flex items-center justify-start pt-8 gap-2 text-xs font-bold tracking-[0.3em] uppercase text-gray-500">
              <span>Performance</span>
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Intuition</span>
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Impact</span>
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:items-end text-gray-400 text-sm font-medium">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary" />
              <a href={`mailto:${siteContent.contact.email}`} className="hover:text-primary transition-colors">{siteContent.contact.email}</a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{siteContent.contact.location}</span>
            </div>
          </div>
        </div>

        {/* Huge Branding Text */}
        <div className="mb-20 overflow-hidden hidden md:block">
          <h2 className="text-[11vw] lg:text-[10.75vw] 2xl:text-[7.75vw] font-extrabold tracking-tighter leading-[1.3] text-white whitespace-nowrap">
            Crafting since 2021
          </h2>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-wrap justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <div className="flex items-center gap-8">
            <span className="text-white text-lg font-black tracking-tighter">Browsi</span>
            <span>{`© ${new Date().getFullYear()} Browsi Agency`}</span>
          </div>
          <div className="flex items-center gap-8">
            <span>{siteContent.contact.location}</span>
            <span>All Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

