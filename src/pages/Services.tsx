import Layout from '@/components/layout/Layout';
import ServicesSection from '@/components/home/ServicesSection';
import ContactSection from '@/components/home/ContactSection';
import { motion } from 'motion/react';

export default function Services() {
  return (
    <Layout
      title="Plumbing Services"
      description="From leaking taps to full bathroom installations, Tom The Plumber provides expert service in Cheltenham and Gloucester."
    >
      <div className="bg-navy pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            My Expert Services
          </motion.h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            High-quality plumbing solutions tailored to your needs. No job is too small, no installation is too big.
          </p>
        </div>
      </div>
      <ServicesSection />
      <ContactSection />
    </Layout>
  );
}
