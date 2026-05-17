import Layout from '@/components/layout/Layout';
import AboutSection from '@/components/home/AboutSection';
import Testimonials from '@/components/home/Testimonials';
import { motion } from 'motion/react';

export default function About() {
  return (
    <Layout
      title="About Tom"
      description="Learn about Tom's 10 years of experience serving the Cheltenham community with premium plumbing services."
    >
      <div className="bg-navy pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            Trusted Local Craftsman
          </motion.h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            A decade of experience and a passion for doing things properly. Get to know the face behind the tools.
          </p>
        </div>
      </div>
      <AboutSection />
      <Testimonials />
    </Layout>
  );
}
