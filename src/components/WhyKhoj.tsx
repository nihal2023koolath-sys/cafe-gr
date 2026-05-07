import { motion } from 'motion/react';
import { Smile, Moon, Laptop, Car, Sparkles, Star } from 'lucide-react';

export default function WhyKhoj() {
  return (
    <section className="slant-section bg-cream after:bg-navy before:bg-navy py-40 overflow-hidden relative text-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl md:text-7xl font-black uppercase leading-none mb-12">
              WHY <br/> <span className="text-mustard italic">GRACIE'S?</span>
            </h2>
            
            <div className="space-y-8">
              {[
                { title: "COZY GARDEN VIBES", desc: "A peaceful outdoor escape for the perfect morning ritual.", color: "text-mustard" },
                { title: "FOR THE WHOLE FAMILY", desc: "Dog-friendly and family-friendly — bring your furry friends!", color: "text-tomato" },
                { title: "HIGH QUALITY BREW", desc: "Premium coffee served with love and beautiful presentation.", color: "text-sky" }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border-2 border-white/20 group-hover:border-white transition-colors">
                    <Star size={20} className={item.color} fill="currentColor" />
                  </div>
                  <div>
                    <h3 className={`font-display text-3xl font-black uppercase ${item.color}`}>{item.title}</h3>
                    <p className="font-sans text-xl text-white/60 font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-[60px] overflow-hidden border-8 border-white shadow-2xl skew-y-3">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200" 
                alt="Cafe Interior" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-navy/20" />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
               animate={{ rotate: [0, 10, -10, 0] }}
               transition={{ duration: 5, repeat: Infinity }}
               className="absolute -top-10 -right-10 w-40 h-40 bg-tomato rounded-full border-4 border-navy shadow-[8px_8px_0_0_#1B2D41] flex items-center justify-center text-center p-4 font-display text-xl font-black transform rotate-12"
            >
              CRAFTED <br/> WITH LOVE
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
