import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export default function Layout({ children, title, description }: LayoutProps) {
  const fullTitle = title ? `${title} | Tom The Plumber` : 'Tom The Plumber | Trusted Cheltenham Plumber';
  const defaultDesc = "Professional, reliable plumbing services in Cheltenham and Gloucester. 10 years experience, zero comebacks. Full installs, leaks, and more.";

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{fullTitle}</title>
        <meta name="description" content={description || defaultDesc} />
        <link rel="canonical" href={window.location.href} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description || defaultDesc} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Tom The Plumber",
              "description": "${description || defaultDesc}",
              "image": "/src/assets/images/hero_plumbing_background_1778991760422.png",
              "telephone": "01242 000 000",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Cheltenham",
                "addressRegion": "Gloucestershire",
                "addressCountry": "GB"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 51.8996,
                "longitude": -2.0784
              },
              "url": "${window.location.origin}",
              "priceRange": "££"
            }
          `}
        </script>
      </Helmet>

      <Navbar />
      
      <main className="flex-grow overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
