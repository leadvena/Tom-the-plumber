import { Link } from 'react-router-dom';
import { Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex flex-col">
            <span className="text-white font-bold text-2xl uppercase tracking-tighter">Tom The Plumber</span>
            <span className="text-electric font-semibold text-sm uppercase tracking-widest">Mastering Residential Plumbing</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Excellence as standard. Delivering premium plumbing engineering and bespoke installations across Gloucestershire for over a decade.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="text-white/40 hover:text-electric transition-colors">
              <Facebook size={24} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {['Services', 'About', 'Gallery', 'Contact'].map((item) => (
              <li key={item}>
                <Link
                  to={`/${item.toLowerCase()}`}
                  className="text-white/60 hover:text-electric transition-colors text-sm"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-bold text-lg mb-6">Services</h4>
          <ul className="space-y-3">
            {[
              'Bathroom Fitting',
              'Boiler Repair',
              'Shower Installation',
              'Emergency Leaks',
              'Pipe Maintenance',
            ].map((item) => (
              <li key={item} className="text-white/60 text-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-bold text-lg mb-6">Get in Touch</h4>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3 text-sm">
              <MapPin className="text-electric shrink-0" size={18} />
              <span className="text-white/60">Cheltenham & Gloucester, UK</span>
            </li>
            <li className="flex items-center space-x-3 text-sm">
              <Phone className="text-electric shrink-0" size={18} />
              <a href="tel:01242000000" className="text-white/60 hover:text-white transition-colors">01242 000 000</a>
            </li>
            <li className="flex items-center space-x-3 text-sm">
              <Mail className="text-electric shrink-0" size={18} />
              <a href="mailto:tom@tomtheplumber.co.uk" className="text-white/60 hover:text-white transition-colors">tom@tomtheplumber.co.uk</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center text-xs text-white/40 gap-4">
        <p>© 2025 Tom The Plumber | All Rights Reserved</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
