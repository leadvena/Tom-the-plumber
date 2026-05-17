import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, MessageSquare, Send } from 'lucide-react';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send an email/API call
  };

  return (
    <section id="contact" className="bg-navy py-24 px-4 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left: Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-white text-4xl md:text-6xl font-bold mb-8 tracking-tight leading-tight">
                Secure Your <span className="text-electric">Quality Guarantee.</span>
              </h2>
              <p className="text-white/60 text-lg mb-12 max-w-md">
                Consult with a master craftsman. We provide comprehensive technical assessments and transparent estimations for all residential mandates.
              </p>

              <div className="space-y-6">
                <a
                  href="tel:01242000000"
                  className="flex items-center space-x-4 bg-white/5 border border-white/10 p-6 rounded-2xl transition-all hover:bg-white/10"
                >
                  <div className="bg-electric p-3 rounded-xl">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">01242 000 000</h4>
                    <p className="text-white/40 text-sm italic font-medium">Tap to call Tom directly</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/441242000000"
                  className="flex items-center space-x-4 bg-white/5 border border-white/10 p-6 rounded-2xl transition-all hover:bg-white/10"
                >
                  <div className="bg-[#25D366] p-3 rounded-xl">
                    <MessageSquare className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">WhatsApp Me</h4>
                    <p className="text-white/40 text-sm italic font-medium">Send photos for a quick estimate</p>
                  </div>
                </a>
              </div>

              {/* Map Placeholder/Embed */}
              <div className="mt-12 overflow-hidden rounded-2xl aspect-video grayscale opacity-50 contrast-125 border border-white/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39535.81165278453!2d-2.1121045763520556!3d51.890693510526084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48711b7145b2069b%3A0xe1040375cf39f280!2sCheltenham!5e0!3m2!1sen!2suk!4v1715840000000!5m2!1sen!2suk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cheltenham Area Map"
                />
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[12px] p-8 md:p-12 shadow-2xl relative"
          >
            {submitted ? (
              <div className="py-20 text-center space-y-4">
                <div className="bg-electric/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="text-electric" size={40} />
                </div>
                <h3 className="text-navy text-3xl font-bold">Message Sent!</h3>
                <p className="text-navy/60">Thanks for reaching out, Tom. I'll be in touch very shortly.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-electric font-bold hover:underline pt-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-navy font-bold text-sm">Your Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-slate-light border-none rounded-xl p-4 text-navy focus:ring-2 focus:ring-electric transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-navy font-bold text-sm">Phone Number</label>
                    <input
                      required
                      type="tel"
                      className="w-full bg-slate-light border-none rounded-xl p-4 text-navy focus:ring-2 focus:ring-electric transition-all"
                      placeholder="07000 000 000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-navy font-bold text-sm">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full bg-slate-light border-none rounded-xl p-4 text-navy focus:ring-2 focus:ring-electric transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-navy font-bold text-sm">Job Type</label>
                  <select className="w-full bg-slate-light border-none rounded-xl p-4 text-navy focus:ring-2 focus:ring-electric transition-all">
                    <option>General Repair / Leak</option>
                    <option>New Installation</option>
                    <option>Bathroom Project</option>
                    <option>Other / Question</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-navy font-bold text-sm">How can I help?</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-slate-light border-none rounded-xl p-4 text-navy focus:ring-2 focus:ring-electric transition-all resize-none"
                    placeholder="Tell me a bit about the job..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-electric text-white font-bold py-5 rounded-xl hover:bg-electric/90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-electric/20 text-lg uppercase tracking-wider"
                >
                  Get Your Free Quote
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
