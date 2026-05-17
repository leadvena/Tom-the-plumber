import Layout from '@/components/layout/Layout';
import Hero from '@/components/home/Hero';
import TrustBar from '@/components/home/TrustBar';
import ServicesSection from '@/components/home/ServicesSection';
import AboutSection from '@/components/home/AboutSection';
import GallerySection from '@/components/home/GallerySection';
import Testimonials from '@/components/home/Testimonials';
import ContactSection from '@/components/home/ContactSection';

export default function Home() {
  return (
    <Layout
      title="Cheltenham's Trusted Plumber"
      description="Professional plumbing services in Cheltenham and Gloucester. 10 years of experience, zero comebacks. Get a free quote today."
    >
      <Hero />
      <TrustBar />
      <ServicesSection />
      <AboutSection />
      <GallerySection />
      <Testimonials />
      <ContactSection />
    </Layout>
  );
}
