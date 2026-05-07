import { motion } from 'motion/react';
import { Phone, Instagram, Calendar, Users, Clock } from 'lucide-react';

export default function ReservationSection() {
  return (
    <section id="reservations" className="py-24 px-6 md:px-12 bg-navy text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-tomato/10 rounded-full blur-[100px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-mint/10 rounded-full blur-[100px] -ml-48 -mb-48" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-2 bg-tomato text-white text-xs font-black uppercase tracking-[0.3em] rounded-lg border-2 border-black shadow-[4px_4px_0_0_#000]">
              Secure Your Spot
            </div>
            <h2 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6">
              RESERVE <br /> <span className="text-tomato italic">A TABLE.</span>
            </h2>
            <p className="text-white/70 text-lg md:text-xl font-medium leading-relaxed max-w-xl">
              Planning a group brunch or a special celebration? We'd love to have you. 
              Our garden sanctuary fills up fast, especially on weekends!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-tomato transition-colors">
                  <Calendar className="text-tomato group-hover:text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-display text-sm font-black uppercase">Tue - Sun</h4>
                  <p className="text-white/40 text-xs">8:00 AM - 2:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-tomato transition-colors">
                  <Users className="text-tomato group-hover:text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-display text-sm font-black uppercase">Group Friendly</h4>
                  <p className="text-white/40 text-xs">Parties of 4+</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-[40px] border-4 border-black shadow-[16px_16px_0_0_#E65C41] text-navy"
          >
            <h3 className="font-display text-3xl font-black uppercase tracking-tight mb-8 text-center">
              HOW TO <span className="text-tomato">BOOK</span>
            </h3>
            
            <div className="space-y-6">
              <a 
                href="tel:+61893595444"
                className="flex items-center justify-between p-6 bg-gooseberry border-2 border-black rounded-2xl hover:translate-y-[-4px] hover:shadow-[6px_6px_0_0_#000] transition-all group"
              >
                <div className="flex items-center gap-4">
                  <Phone className="text-tomato" />
                  <div className="text-left">
                    <span className="block font-black uppercase text-xs tracking-widest text-navy/40">Quickest Way</span>
                    <span className="font-display text-xl font-black">+61 8 9359 5444</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center group-hover:bg-tomato transition-colors">
                  →
                </div>
              </a>

              <a 
                href="https://instagram.com/graciescafe45"
                target="_blank"
                className="flex items-center justify-between p-6 bg-gooseberry border-2 border-black rounded-2xl hover:translate-y-[-4px] hover:shadow-[6px_6px_0_0_#000] transition-all group"
              >
                <div className="flex items-center gap-4">
                  <Instagram className="text-tomato" />
                  <div className="text-left">
                    <span className="block font-black uppercase text-xs tracking-widest text-navy/40">Instagram</span>
                    <span className="font-display text-xl font-black">@graciescafe45</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center group-hover:bg-tomato transition-colors">
                  →
                </div>
              </a>

              <p className="text-center text-[10px] font-black uppercase tracking-widest text-navy/30 pt-4">
                * Please note: We closed on Mondays.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
