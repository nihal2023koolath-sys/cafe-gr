import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const galleryItems = [
  { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200', title: 'VIBES', rotate: -2 },
  { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200', title: 'CRAFT', rotate: 3 },
  { src: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200', title: 'BOLD', rotate: -1 },
  { src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200', title: 'LATE', rotate: 2 },
];

export default function Gallery() {
  return (
    <section className="bg-mustard py-40 overflow-hidden relative border-y-[12px] border-navy">
      <div className="max-w-7xl mx-auto px-6 mb-24 relative z-10">
        <h2 className="font-display text-6xl md:text-8xl text-navy font-black uppercase tracking-tighter leading-none text-center">
          GRACIE'S <span className="text-white italic">MOMENTS.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-[1600px] mx-auto px-6">
        {galleryItems.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50, rotate: item.rotate }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, rotate: 0 }}
            className="relative h-[500px] rounded-[60px] overflow-hidden border-8 border-navy shadow-[16px_16px_0_0_#1B2D41]"
          >
            <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-navy/30 hover:bg-transparent transition-colors" />
            <div className="absolute bottom-10 left-0 right-0 text-center">
               <span className="font-display text-5xl text-white font-black drop-shadow-2xl uppercase italic tracking-widest">{item.title}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-32 w-full py-12 bg-navy text-white overflow-hidden transform rotate-2">
         <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-12"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="font-display text-3xl font-black uppercase tracking-[0.3em]">
              PEEP THE VIBES <Star className="inline mx-4" fill="currentColor" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
