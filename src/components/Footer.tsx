import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Facebook, Twitter, Coffee, Smile } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Menu', href: '/menu' },
    { name: 'Find Us', href: '/findus' },
  ];

  return (
    <footer className="bg-navy pt-40 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-24 bg-mustard transform -skew-y-3 -translate-y-12 z-0" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-32">
        <h2 className="font-display text-6xl md:text-8xl text-white font-black uppercase tracking-tighter leading-none mb-4">
          STAY <span className="text-tomato italic transform -rotate-3 inline-block">VIBY.</span>
        </h2>
        <div className="w-24 h-4 bg-tomato mx-auto rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-4 mb-10 group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 border-4 border-navy shadow-[6px_6px_0_0_#FFF]">
                <Smile className="text-navy w-10 h-10" />
              </div>
              <span className="font-dancing text-4xl md:text-5xl text-white lowercase italic">
                gracie's <span className="text-tomato inline-block transform -rotate-1">cafe</span>
              </span>
            </Link>
            <p className="font-display text-3xl text-white/40 font-black uppercase mb-10 max-w-sm">
              "Your <span className="text-white underline decoration-tomato underline-offset-8">Garden</span> Escape."
            </p>
            <div className="flex gap-6">
              {[Instagram].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="https://instagram.com/graciescafe45" 
                  target="_blank"
                  className="w-14 h-14 bg-white/5 border-2 border-white/10 rounded-full flex items-center justify-center text-white/40 hover:bg-tomato hover:text-white hover:border-white transition-all shadow-xl"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-black uppercase tracking-widest text-sky mb-10">Quick Fixes</h4>
            <ul className="flex flex-col gap-6">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="font-sans text-lg font-bold text-white/60 hover:text-white transition-colors uppercase">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-black uppercase tracking-widest text-sky mb-10">Find Us</h4>
            <address className="not-italic flex flex-col gap-6 font-sans text-lg font-bold text-white/60">
              <p>45A Berkshire Rd, Forrestfield <br /> WA 6058, Australia</p>
              <p>+61 8 9359 5444</p>
              <p className="bg-tomato/20 text-tomato inline-block px-4 py-2 rounded-xl border border-tomato/50">Tue-Sun: 8:00 AM – 2:00 PM</p>
            </address>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-display text-[10px] font-black uppercase tracking-widest text-white/30">
            Copyright © {currentYear} Gracie's Cafe. All Rights Reserved.
          </p>
          <div className="flex gap-10">
            <a href="#" className="font-display text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="font-display text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* Decorative large logo in background */}
      <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 pointer-events-none opacity-[0.05]">
        <h2 className="font-dancing text-[25vw] text-white whitespace-nowrap italic">gracie's</h2>
      </div>
    </footer>
  );
}
