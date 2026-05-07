import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ExternalLink, ShoppingBag } from 'lucide-react';

export default function CTA() {
  const [showOrderOptions, setShowOrderOptions] = useState(false);

  return (
    <section id="cta" className="slant-section bg-cream after:bg-mustard before:bg-mustard py-52 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-6xl md:text-8xl text-navy font-black uppercase leading-[0.8] mb-12">
            SAVE A <br />
            <span className="text-white italic transform -rotate-1 inline-block">SEAT.</span>
          </h2>
          
          <div className="flex flex-col md:flex-row justify-center gap-8 mt-16">
            <motion.a
              href="tel:+61893595444"
              className="px-16 py-8 bg-navy text-white font-display text-2xl font-black rounded-full border-4 border-navy shadow-[10px_10px_0_0_rgba(230,92,65,1)] hover:-translate-y-2 active:translate-y-0 transition-all uppercase tracking-widest"
            >
              Call to Book
            </motion.a>

            <div className="flex flex-col items-center gap-4">
              <a
                href="https://instagram.com/graciescafe45"
                target="_blank"
                className="px-16 py-8 bg-white border-4 border-navy text-navy font-display text-2xl font-black rounded-full shadow-[10px_10px_0_0_#1B2D41] hover:-translate-y-2 active:translate-y-0 transition-all uppercase tracking-widest flex items-center gap-3"
              >
                FOLLOW ON INSTAGRAM
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
