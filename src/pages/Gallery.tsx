import Layout from '@/components/layout/Layout';
import GallerySection from '@/components/home/GallerySection';
import ContactSection from '@/components/home/ContactSection';
import { motion } from 'motion/react';

export default function Gallery() {
  return (
    <Layout
      title="Work Gallery"
      description="View photos of recent plumbing repairs and installations completed by Tom in the Cheltenham area."
    >
      <div className="bg-navy pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            Gallery of Recent Work
          </motion.h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            Evidence of quality craftsmanship. From intricate repairs to stunning new suite installs.
          </p>
        </div>
      </div>
      <GallerySection />
      <ContactSection />
    </Layout>
  );
}
