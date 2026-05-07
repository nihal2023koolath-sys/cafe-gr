import { motion } from 'motion/react';

export default function Story() {
  return (
    <section className="font-sans">
      <div className="space-y-0">
        {/* The Art of Brew Section */}
        <div className="bg-navy py-20 px-6 md:py-32 md:px-12 border-b border-white/5 relative overflow-hidden">
          {/* Premium Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://i.ibb.co/gZWhH6BY/image.png" 
              alt="Art of Brew Background" 
              className="w-full h-full object-cover opacity-40 grayscale contrast-125"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-navy/70" />
          </div>

          <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-mustard font-black text-sm uppercase tracking-[0.3em] mb-4 block"
              >
                Signature Experience
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-white font-black text-4xl md:text-7xl uppercase tracking-tighter mb-8 leading-none"
              >
                THE ART <br /> OF BREW.
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-white/80 text-lg md:text-xl leading-relaxed font-medium italic border-l-4 border-mustard pl-6">
                "At Gracie's Cafe, we don't just serve brunch; we curate a garden sanctuary. Every dish is a canvas, and every cup is a moment of peace."
              </p>
              <p className="text-white/60 text-sm md:text-base leading-relaxed font-medium">
                Located in the heart of Forrestfield, we believe that a great cafe is the soul of the community—a place where families, hikers, and pets all feel at home.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="text-center">
                  <div className="text-mustard font-black text-2xl">100%</div>
                  <div className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Arabica</div>
                </div>
                <div className="w-[1px] h-10 bg-white/10" />
                <div className="text-center">
                  <div className="text-mustard font-black text-2xl">Micro</div>
                  <div className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Roasted</div>
                </div>
                <div className="w-[1px] h-10 bg-white/10" />
                <div className="text-center">
                  <div className="text-mustard font-black text-2xl">Ethical</div>
                  <div className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Sourced</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* The Space & Soul Section */}
        <div className="bg-gooseberry py-24 px-6 md:px-12 border-b border-black/10 relative overflow-hidden">
          {/* Decorative Image Background */}
          <div className="absolute inset-0 z-0 opacity-10">
             <img 
               src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2070" 
               alt="Cafe vibe"
               className="w-full h-full object-cover grayscale"
               referrerPolicy="no-referrer"
             />
          </div>
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-grid-black z-10" style={{ backgroundSize: '40px 40px' }} />
          
          <div className="max-w-[1100px] mx-auto relative z-20">
            <div className="flex flex-col md:flex-row gap-16 items-start">
              <div className="flex-1">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-navy font-black text-4xl md:text-7xl uppercase tracking-tighter mb-8 leading-[0.9]"
                >
                  THE <br /> SPACE & <br /> SOUL.
                </motion.h2>
                <motion.div 
                   initial={{ opacity: 0, width: 0 }}
                   whileInView={{ opacity: 1, width: 80 }}
                   viewport={{ once: true }}
                   className="h-2 bg-tomato mb-10"
                />
              </div>
              <div className="flex-1 space-y-8">
                <motion.p 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-navy/80 text-xl md:text-3xl font-black uppercase tracking-tighter leading-none"
                >
                  Garden warmth meets cozy sanctuary. Our space is an extension of your own backyard.
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-navy/60 text-sm md:text-lg leading-relaxed font-medium"
                >
                  From our sun-drenched outdoor seating to the friendly smiles of our team, every detail is meant to make you feel at home. We've created a retreat for the post-hike recharge and the slow Sunday brunchers. It's a place where time slows down, and conversations flow in the fresh garden air.
                </motion.p>
                <div className="grid grid-cols-2 gap-8 pt-6 border-t border-navy/10">
                  <div>
                    <h4 className="font-black text-navy uppercase text-xs tracking-widest mb-2">Vibe</h4>
                    <p className="text-navy/50 text-sm font-bold">Cozy Garden</p>
                  </div>
                   <div>
                    <h4 className="font-black text-navy uppercase text-xs tracking-widest mb-2">Experience</h4>
                    <p className="text-navy/50 text-sm font-bold">Family & Dog Friendly</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
