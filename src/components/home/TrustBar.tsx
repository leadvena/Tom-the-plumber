import { CheckCircle, Wrench, MapPin, PhoneCall, Clock, ShieldCheck, Hammer, Map } from 'lucide-react';
import { motion } from 'motion/react';

const stats = [
  { icon: Clock, text: "A Decade of Mastery" },
  { icon: CheckCircle, text: "Unrivalled Track Record" },
  { icon: MapPin, text: "Premier Regional Service" },
  { icon: PhoneCall, text: "Prioritised Rapid Response" },
];

export default function TrustBar() {
  return (
    <section className="bg-slate-light py-10 border-y border-navy/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-4 group"
            >
              <div className="bg-white p-3 rounded-2xl shadow-sm group-hover:shadow-md group-hover:shadow-electric/10 transition-all duration-300">
                <stat.icon className="text-electric" size={24} />
              </div>
              <span className="text-navy font-bold text-sm md:text-base">{stat.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
