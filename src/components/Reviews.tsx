import { motion } from 'motion/react';
import { Star, Smile } from 'lucide-react';

const reviews = [
  { name: "Sarah L.", text: "Excellent coffee quality and the smashed avo with chorizo was a game changer!", rating: 5 },
  { name: "James M.", text: "Beautiful outdoor seating and very dog-friendly. Perfect post-hike spot.", rating: 5 },
  { name: "Emma W.", text: "Great vegetarian & gluten-free options. The staff are so welcoming.", rating: 5 },
  { name: "David K.", text: "Consistent food quality every time. Best brunch in Forrestfield.", rating: 5 },
  { name: "Olivia R.", text: "Generous portions and beautiful food presentation. Highly recommend!", rating: 5 },
  { name: "Mark T.", text: "Friendly and welcoming staff. A cozy retreat from the city.", rating: 5 },
];

export default function Reviews() {
  return (
    <section className="bg-navy py-40 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(230,92,65,0.1),transparent)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 mb-24 relative z-10 text-center">
        <h2 className="font-display text-6xl md:text-8xl text-white font-black uppercase leading-none mb-6">
          GRACIE'S <span className="text-tomato italic">LOVE.</span>
        </h2>
        <p className="font-sans text-xl text-white/40 tracking-[0.4em] font-black uppercase">WHAT THE FOLKS SAY</p>
      </div>

      <div className="flex overflow-hidden">
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-8 py-10"
        >
          {[...reviews, ...reviews, ...reviews, ...reviews].map((review, idx) => (
            <div key={idx} className="w-[300px] md:w-[450px] bg-white p-10 rounded-[40px] border-4 border-white inline-block shadow-2xl skew-x-[-2deg] transition-transform hover:rotate-2">
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-tomato text-tomato" />
                ))}
              </div>
              <p className="font-display text-2xl md:text-3xl text-navy mb-8 font-black uppercase leading-tight whitespace-normal">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-sky rounded-full flex items-center justify-center border-2 border-navy">
                    <Smile className="text-white" />
                 </div>
                 <h4 className="font-display font-black text-xl text-navy uppercase">{review.name}</h4>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
