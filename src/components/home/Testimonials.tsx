import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah M.",
    location: "Cheltenham",
    quote: "Tom's technical diagnostic skills are exceptional. He resolved an intricate drainage issue that multiple previously engaged firms failed to identify. Meticulous, professional, and transparent.",
    rating: 5,
  },
  {
    name: "James L.",
    location: "Gloucester",
    quote: "Commissioned Tom for a sophisticated master bathroom suite installation. The level of architectural precision and finish is outstanding. He is a master of his craft.",
    rating: 5,
  },
  {
    name: "Emily R.",
    location: "Cheltenham",
    quote: "Unparalleled reliability. The project was executed with clinical efficiency and the site was left in pristine condition. The benchmark for trade services.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-navy py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white text-4xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Client Perspectives
          </motion.h2>
          <div className="w-20 h-1.5 bg-electric mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-10 rounded-[12px] relative group"
            >
              <Quote className="absolute top-6 right-6 text-white/5" size={48} />
              
              <div className="flex mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-electric fill-electric" size={18} />
                ))}
              </div>

              <p className="text-white/80 text-lg italic mb-8 leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div>
                <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                <p className="text-electric font-semibold text-sm uppercase tracking-wider">{testimonial.location}</p>
              </div>

              {/* Hover effect */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-electric group-hover:w-full transition-all duration-500 rounded-b-[12px]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
