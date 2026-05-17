import Layout from '@/components/layout/Layout';
import ContactSection from '@/components/home/ContactSection';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <Layout
      title="Get a Quote"
      description="Contact Tom The Plumber today for a free quote on any plumbing job in Cheltenham or Gloucester."
    >
      <div className="bg-navy pt-32 pb-10 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            Let's Get Started
          </motion.h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto mb-10">
            Reach out via the form below, call me directly, or send a WhatsApp. I look forward to working with you.
          </p>
        </div>
      </div>
      <ContactSection />
    </Layout>
  );
}
