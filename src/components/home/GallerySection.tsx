import { motion } from 'motion/react';
import { Eye, Check } from 'lucide-react';

const galleryItems = [
  {
    title: "New Shower Install",
    image: "/src/assets/images/shower_installation_gallery_1778991815677.png",
  },
  {
    title: "Full Bathroom Fit",
    image: "/src/assets/images/bathroom_renovation_gallery_1778991796674.png",
  },
  {
    title: "Leak Repair",
    image: "/src/assets/images/plumbing_fixing_leak_1778991830457.png",
  },
  {
    title: "Classic Suite Install",
    image: "/src/assets/images/classic_bathroom_suite_gallery_1778993354040.png",
  },
  {
    title: "Kitchen Plumbing",
    image: "/src/assets/images/modern_kitchen_plumbing_gallery_1778993374564.png",
  },
  {
    title: "Under-sink Precision",
    image: "/src/assets/images/undersink_pipework_detail_gallery_1778993394194.png",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="bg-white py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:row items-center justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-navy text-4xl md:text-5xl font-bold mb-4 tracking-tight">Portfolio of Excellence</h2>
            <div className="w-20 h-1.5 bg-electric rounded-full" />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-navy/60 max-w-md md:text-right"
          >
            Evidence of quality craftsmanship. A selection of recently completed high-spec plumbing and heating projects.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-square rounded-[12px] overflow-hidden shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-6 text-center">
                <div className="bg-electric p-3 rounded-full mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Check className="text-white" size={24} />
                </div>
                <h3 className="text-white font-bold text-xl mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  Job Done ✔️
                </h3>
                <p className="text-white/80 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  {item.title}
                </p>
              </div>

              {/* Hover Glow Border Effect */}
              <div className="absolute inset-0 border-0 group-hover:border-[4px] border-electric/30 transition-all duration-300 rounded-[12px]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
