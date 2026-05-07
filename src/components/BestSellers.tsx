import { motion } from 'motion/react';
import { Star, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const signatureItems = [
  { name: "SMASHED AVO & CHORIZO", img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800" },
  { name: "EGG BENEDICT", img: "https://images.unsplash.com/photo-1608039829572-7852bf5c7c6d?q=80&w=800" },
  { name: "FRENCH BRIOCHE TOAST", img: "https://images.unsplash.com/photo-1484723046830-9426f0923062?q=80&w=800" },
  { name: "BIG BREAKFAST", img: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=800" },
  { name: "BUTTERMILK CHICKEN BURGER", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800" },
  { name: "BEEF BURGER", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800" },
];

export default function BestSellers() {
  return (
    <section className="bg-navy py-0 overflow-hidden relative border-y-[12px] border-mustard">
      <div className="flex bg-white py-20 pb-40 overflow-hidden">
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-20 items-center"
        >
          {[...signatureItems, ...signatureItems, ...signatureItems].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center group cursor-pointer">
              <div className="relative w-[300px] md:w-[500px] aspect-square rounded-[60px] overflow-hidden border-8 border-navy mb-8 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-8 right-8 bg-tomato text-white font-display text-xl px-6 py-2 rounded-full border-4 border-navy shadow-[4px_4px_0_0_#1B2D41]">
                   GRACIE'S.
                </div>
              </div>
              <h3 className="font-display text-4xl md:text-5xl text-navy font-black uppercase tracking-tighter group-hover:text-tomato transition-colors">
                {item.name}
              </h3>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
