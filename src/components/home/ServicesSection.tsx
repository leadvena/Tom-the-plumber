import { Droplets, ShowerHead, Bath, Flame, Settings, HandMetal, PenTool as Tool, Pipette as Pipe, LayoutPanelTop } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: "Leak Mitigation",
    description: "Advanced diagnostics and permanent resolution for residential plumbing leaks.",
    icon: Droplets,
  },
  {
    title: "Luxury Shower Suites",
    description: "Installation of high-performance digital and thermostatic showering technology.",
    icon: ShowerHead,
  },
  {
    title: "High-Spec Bathrooms",
    description: "Full-service modernisations focusing on premium aesthetics and durability.",
    icon: Bath,
  },
  {
    title: "Hydronic Optimisation",
    description: "Heating system maintenance, boiler servicing, and efficiency engineering.",
    icon: Flame,
  },
  {
    title: "Core Infrastructure",
    description: "Remediation and replacement of primary residential pipework and drainage.",
    icon: Pipe,
  },
  {
    title: "Full-Scale Architecture",
    description: "Complete plumbing design and installation for luxury new-build properties.",
    icon: LayoutPanelTop,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-navy text-4xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Specialist Expertise
          </motion.h2>
          <div className="w-20 h-1.5 bg-electric mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-navy p-8 rounded-[12px] group relative overflow-hidden transition-all border border-white/5 hover:border-electric/50"
            >
              {/* Icon Background Glow */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-electric/5 rounded-full blur-2xl group-hover:bg-electric/20 transition-all duration-500" />
              
              <div className="bg-electric p-4 rounded-xl inline-block mb-6 shadow-lg shadow-electric/20">
                <service.icon className="text-white" size={28} />
              </div>
              
              <h3 className="text-white text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Hover Glow Border Effect */}
              <div className="absolute inset-0 rounded-[12px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute inset-0 shadow-[0_0_20px_rgba(37,99,235,0.15)] rounded-[12px]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
