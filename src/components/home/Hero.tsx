import { motion } from 'motion/react';
import { Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-navy overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_plumbing_background_1778991760422.png"
          alt="Professional Plumbing Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-electric/10 border border-electric/20 rounded-full px-4 py-1 mb-8"
          >
            <span className="text-electric text-xs font-bold uppercase tracking-widest">Accredited Local Master Plumber Since 2014</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white text-5xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight"
          >
            Master Plumbing for <span className="text-electric">Cheltenham Homes</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/70 text-lg md:text-xl mb-10 leading-relaxed max-w-lg"
          >
            Precision engineering meets local reliability. From emergency repairs to bespoke bathroom installations, we deliver excellence without compromise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-8"
          >
            <a
              href="tel:01242000000"
              className="inline-flex items-center justify-center space-x-3 bg-electric text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-electric/90 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-electric/25"
            >
              <Phone size={20} />
              <span>Call Now</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center space-x-2 bg-transparent border-2 border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/5 transition-all"
            >
              <span>Get a Free Quote</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center space-x-6 text-white/50 font-medium"
          >
            <p className="flex items-center space-x-2">
              <span className="text-electric font-bold text-lg">01242 000 000</span>
            </p>
          </motion.div>
        </div>
      </div>

      {/* Decorative side element */}
      <div className="absolute right-0 top-0 bottom-0 w-1/4 bg-electric/5 skew-x-12 transform translate-x-1/2 -z-1" />
    </section>
  );
}
