import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';

export default function FindUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const locations = [
    {
      city: 'FORRESTFIELD',
      address: '45A Berkshire Rd, Forrestfield WA 6058, Australia',
      phone: '+61 8 9359 5444',
      hours: 'Tue-Sun: 8:00 AM - 2:00 PM (Monday Closed)',
      color: 'bg-mustard',
      status: 'active'
    }
  ];

  return (
    <div className="min-h-screen bg-gooseberry flex flex-col font-sans">
      {/* Top Ticker Banner */}
      <div className="bg-tomato border-b border-black overflow-hidden py-3">
         <motion.div 
           initial={{ x: 0 }}
           animate={{ x: "-50%" }}
           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
           className="whitespace-nowrap flex text-white font-sans text-xl md:text-3xl font-black uppercase tracking-tighter"
         >
            {[...Array(20)].map((_, i) => (
              <span key={i} className="px-12">
                VISIT THE GARDEN • GRACIE'S CAFE • FORRESTFIELD
              </span>
            ))}
         </motion.div>
      </div>

      <main className="flex-grow py-20 px-6 md:px-12">
         <div className="max-w-6xl mx-auto mb-24 text-center">
            <h1 className="font-display text-6xl md:text-9xl text-navy font-black uppercase tracking-tighter leading-none mb-4">
              FIND US
            </h1>
            <div className="h-4 w-40 bg-tomato mx-auto" />
         </div>

         <div className="max-w-7xl mx-auto space-y-12">
            {locations.map((loc, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className={`grid grid-cols-1 md:grid-cols-12 border-4 border-black rounded-3xl overflow-hidden shadow-[12px_12px_0_0_rgb(0,0,0)] ${loc.status === 'soon' ? 'opacity-80' : ''}`}
              >
                 {/* Map/Image Side */}
                 <div className={`md:col-span-5 ${loc.color} p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r-4 border-black relative overflow-hidden`}>
                    <h2 className="font-display text-4xl md:text-6xl text-white font-black uppercase tracking-tighter leading-none mb-12">
                      {loc.city}
                    </h2>
                    <div className="w-full aspect-square bg-[#ede7d8] rounded-xl border-2 border-black/20 flex items-center justify-center relative overflow-hidden">
                       <MapPin className="text-navy opacity-5 w-40 h-40 absolute" strokeWidth={1} />
                       <div className="z-10 text-center p-6">
                         <MapPin className="mx-auto text-tomato mb-4" size={48} fill="currentColor" />
                         <p className="font-sans font-black text-navy uppercase text-sm tracking-widest">MAP VIEW LOADING...</p>
                       </div>
                    </div>
                 </div>

                 {/* Info Side */}
                 <div className="md:col-span-7 bg-white p-8 md:p-16 flex flex-col justify-between">
                    <div className="space-y-10">
                       <div className="flex gap-6 items-start">
                          <MapPin className="text-tomato shrink-0" size={32} />
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-navy/30 block mb-2">Location</span>
                            <p className="font-sans text-xl md:text-2xl font-bold leading-tight">{loc.address}</p>
                          </div>
                       </div>

                       <div className="flex gap-6 items-start">
                          <Phone className="text-mint shrink-0" size={32} />
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-navy/30 block mb-2">Contact</span>
                            <p className="font-sans text-xl md:text-2xl font-bold leading-tight">{loc.phone}</p>
                          </div>
                       </div>

                       <div className="flex gap-6 items-start">
                          <Clock className="text-mustard shrink-0" size={32} />
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-navy/30 block mb-2">Hours</span>
                            <p className="font-sans text-xl md:text-2xl font-bold leading-tight">{loc.hours}</p>
                          </div>
                       </div>
                    </div>

                    <div className="mt-16 flex flex-col sm:flex-row gap-4">
                       <a 
                         href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address)}`}
                         target="_blank"
                         className="flex-1 bg-navy text-white py-5 px-8 rounded-xl font-display uppercase tracking-widest flex items-center justify-center gap-3 hover:translate-y-[-4px] shadow-[0_6px_0_0_rgb(0,0,0)] transition-all active:translate-y-[2px] active:shadow-none"
                       >
                          NAVIGATE ME <ExternalLink size={20} />
                       </a>
                    </div>
                 </div>
              </motion.div>
            ))}
         </div>
      </main>

    </div>
  );
}
