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
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-6',
        scrolled ? 'bg-navy/90 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-4 border-b border-white/5' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="group flex flex-col relative z-10">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-8 bg-electric rounded-full hidden sm:block" />
            <div className="flex flex-col">
              <span className="text-white font-black text-2xl leading-none uppercase tracking-tighter transition-all group-hover:text-electric">
                Tom <span className="text-electric group-hover:text-white transition-colors">The</span> Plumber
              </span>
              <span className="text-white/40 font-bold text-[10px] uppercase tracking-[0.3em] mt-1">
                Cheltenham & Gloucester
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  'relative px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all duration-300',
                  isActive ? 'text-white' : 'text-white/70 hover:text-white'
                )}
              >
                <span className="relative z-10">{link.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-electric"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          <div className="pl-6">
            <a
              href="tel:01242000000"
              className="group relative flex items-center space-x-3 bg-electric text-white px-6 py-3 rounded-xl font-bold text-sm overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_10px_20px_-10px_rgba(37,99,235,0.5)]"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <Phone size={16} className="relative z-10 group-hover:rotate-12 transition-transform" />
              <span className="relative z-10">01242 000 000</span>
            </a>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative z-10 text-white p-2 w-10 h-10 flex items-center justify-center"
          aria-label="Toggle menu"
        >
          <div className="relative w-6 h-6">
            <motion.span
              animate={isOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }}
              className="absolute top-1/2 left-0 w-full h-0.5 bg-white block origin-center"
            />
            <motion.span
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="absolute top-1/2 left-0 w-full h-0.5 bg-white block"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }}
              className="absolute top-1/2 left-0 w-full h-0.5 bg-white block origin-center"
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 z-40 bg-navy flex flex-col justify-center p-12 overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-electric/10 rounded-full blur-[100px] -z-1" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-electric/5 rounded-full blur-[80px] -z-1" />

            <div className="flex flex-col space-y-8">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      'text-4xl font-black uppercase tracking-tighter transition-all',
                      location.pathname === link.path ? 'text-electric' : 'text-white/40 hover:text-white'
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-12"
              >
                <a
                  href="tel:01242000000"
                  className="flex items-center justify-center space-x-4 bg-electric text-white px-8 py-6 rounded-2xl font-black text-2xl shadow-2xl shadow-electric/20"
                >
                  <Phone size={28} />
                  <span>Call Tom Now</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
