import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4',
        scrolled ? 'bg-navy/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex flex-col">
          <span className="text-white font-bold text-xl leading-tight uppercase tracking-tighter">Tom The Plumber</span>
          <span className="text-electric font-semibold text-xs uppercase tracking-[0.2em]">Cheltenham & Gloucester</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-electric',
                location.pathname === link.path ? 'text-electric' : 'text-white'
              )}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="tel:01242000000"
            className="flex items-center space-x-2 bg-electric text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:bg-electric/90 hover:scale-105 active:scale-95 shadow-lg shadow-electric/20"
          >
            <Phone size={16} />
            <span>01242 000 000</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy absolute top-full left-0 right-0 overflow-hidden shadow-2xl border-t border-white/5"
          >
            <div className="flex flex-col space-y-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    'text-lg font-medium transition-colors',
                    location.pathname === link.path ? 'text-electric' : 'text-white/80'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="tel:01242000000"
                className="flex items-center justify-center space-x-2 bg-electric text-white px-5 py-4 rounded-xl font-bold text-lg"
              >
                <Phone size={20} />
                <span>Call Tom Now</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
