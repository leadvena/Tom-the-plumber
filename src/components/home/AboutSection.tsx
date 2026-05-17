import { motion } from 'motion/react';
import { Award, GraduationCap } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="bg-slate-light py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Photos */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10 border-4 border-white">
              <img
                src="/src/assets/images/tom_the_plumber_at_work_1778991778884.png"
                alt="Tom working on plumbing"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Visual Decoration */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-electric/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 flex flex-col items-center">
              <GraduationCap className="text-electric mb-2" size={32} />
              <span className="text-navy font-bold text-sm text-center leading-tight">Trained at<br/>Cardiff University</span>
            </div>
          </motion.div>

          {/* Right: Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block bg-electric/10 text-electric px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              The Craftsman Behind the Tools
            </div>
            <h2 className="text-navy text-4xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">
              A Personal Approach to <span className="text-electric">Professional Plumbing</span>
            </h2>
            <div className="space-y-6 text-navy/80 text-lg leading-relaxed">
              <p>
                Hi, I'm Tom — a professional plumber based in Cheltenham with a decade of expertise in elite residential plumbing. I founded this practice with a commitment to technical excellence and uncompromising reliability.
              </p>
              <p className="font-medium text-navy">
                The core of my reputation is built on architectural integrity. I don't just fix problems; I provide engineered solutions that ensure your home's infrastructure remains faultless.
              </p>
              <p>
                My work is primarily driven by referral and word-of-mouth, which I believe is the ultimate indicator of quality. Whether it's a critical emergency repair or a sophisticated bathroom installation, I apply the same meticulous precision to every task.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="flex items-center space-x-3">
                <div className="bg-electric/10 p-2 rounded-lg">
                  <Award className="text-electric" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy">10+ Years</h4>
                  <p className="text-navy/60 text-xs uppercase font-bold tracking-wider">Experience</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-electric/10 p-2 rounded-lg">
                  <Award className="text-electric" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy">100% Proper</h4>
                  <p className="text-navy/60 text-xs uppercase font-bold tracking-wider">Quality Guarantee</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
