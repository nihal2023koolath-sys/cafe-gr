import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const team = [
    { name: 'Jasim Menattil', role: 'Partner & Procurement', color: 'bg-mint' },
    { name: 'Nayeem Malik', role: 'Partner & HR Specialist', color: 'bg-mustard' },
    { name: 'Vishnu N Menon', role: 'Managing Director & Finance', color: 'bg-tomato' },
    { name: 'Sarbas Ahamed', role: 'Partner & Operations Executive', color: 'bg-teal-dark' },
    { name: 'Mohammed Arshaq', role: 'Partner & Quality Control', color: 'bg-forest' },
    { name: 'Mehroof Ahamed', role: 'Partner & Strategic Expansion', color: 'bg-mustard' },
    { name: 'Muhsin Junaid', role: 'Partner & Marketing Lead', color: 'bg-mint' }
  ];

  return (
    <div className="min-h-screen bg-gooseberry flex flex-col font-sans">
      <main className="flex-grow">
        {/* Who We Are Hero */}
        <section className="bg-tomato py-20 md:py-32 px-6 md:px-12 border-b border-black">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white font-display text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none"
            >
              OUR STORY
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white text-lg md:text-2xl font-bold leading-relaxed max-w-4xl mx-auto opacity-90"
            >
              Gracie's Cafe is your cozy garden escape in Forrestfield, where high-quality coffee meets beautiful food presentation and a warm, welcoming atmosphere.
            </motion.p>
          </div>
        </section>

        {/* The Grid Story */}
        <section className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-forest py-20 px-8 md:px-24 flex flex-col justify-center space-y-6 md:space-y-8 border-b md:border-b-0 md:border-r border-black">
            <h2 className="text-white font-display text-4xl md:text-6xl font-black uppercase tracking-tighter italic leading-none">THE JOURNEY</h2>
            <p className="text-white/80 text-sm md:text-lg leading-relaxed font-bold">
              Located right next to Hillside Church, Gracie's was born out of a love for great morning rituals. We've built a sanctuary for post-hike visits, dog lovers, and families seeking the perfect brunch spot in the hills.
            </p>
          </div>
          <div className="bg-mustard p-10 md:p-20 overflow-hidden flex items-center justify-center">
             <motion.div 
               initial={{ rotate: -5, scale: 1.1 }}
               whileInView={{ rotate: 1, scale: 1 }}
               className="w-full max-w-md aspect-[4/5] bg-white border-4 border-black border-b-[20px] shadow-2xl p-6 flex flex-col"
             >
                <div className="flex-grow bg-gray-200 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale" alt="Gracie's History" />
                </div>
                <div className="mt-4 text-center font-display text-2xl md:text-3xl text-black font-black uppercase tracking-tighter">ESTABLISHED BRAND</div>
             </motion.div>
          </div>
        </section>

        {/* Leadership Section - Modified to be generic/passion focused */}
        <section className="py-24 px-6 md:px-12 bg-gooseberry border-t border-black">
           <div className="max-w-6xl mx-auto mb-20 text-center">
              <h2 className="text-navy font-display text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4">WHAT WE STAND FOR</h2>
              <div className="h-2 w-32 bg-tomato mx-auto" />
           </div>

           <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-center md:text-left">
              {[
                { title: 'QUALITY COFFEE', desc: 'Expertly roasted beans and precision brewing for the perfect cup every time.', icon: 'bg-mint' },
                { title: 'GARDEN VIBES', desc: 'Our outdoor seating offers a peaceful retreat for you and your furry friends.', icon: 'bg-mustard' },
                { title: 'FRESH BRUNCH', desc: 'Beautifully presented, generous portions made with locally sourced ingredients.', icon: 'bg-tomato' }
              ].map((value, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white border-2 border-black rounded-xl p-8 shadow-[6px_6px_0_0_rgb(0,0,0)] flex flex-col space-y-4 hover:translate-y-[-4px] hover:shadow-[10px_10px_0_0_rgb(0,0,0)] transition-all cursor-default"
                >
                   <div className={`w-12 h-12 rounded-lg ${value.icon} border border-black/10 mx-auto md:mx-0`} />
                   <div>
                     <h3 className="font-display text-2xl font-black text-navy uppercase tracking-tight">{value.title}</h3>
                     <p className="font-sans text-sm font-bold text-navy/60 leading-relaxed mt-2">{value.desc}</p>
                   </div>
                </motion.div>
              ))}
           </div>
        </section>
      </main>

      <footer className="bg-navy py-12 flex flex-col items-center space-y-4">
        <div className="font-dancing text-white text-6xl select-none lowercase italic leading-none">gracie's cafe.</div>
      </footer>
    </div>
  );
}
