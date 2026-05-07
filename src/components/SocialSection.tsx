import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import Ticker from './Ticker';

export default function SocialSection() {
  return (
    <section className="bg-gooseberry">
      {/* Top Split Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Call Now Section */}
        <div className="bg-tomato py-12 px-6 md:py-20 md:px-10 flex flex-col items-center justify-center text-center">
          <h2 className="font-display text-3xl md:text-6xl text-white font-black uppercase leading-tight mb-6 md:mb-8 tracking-tighter">
            BOOK A<br />TABLE
          </h2>
          <a 
            href="tel:+61893595444"
            className="px-6 py-2 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-tomato transition-all uppercase tracking-widest text-xs"
          >
            CALL US NOW
          </a>
        </div>

        {/* Instagram Section */}
        <div className="bg-mustard py-12 px-6 md:py-20 md:px-10 flex flex-col items-center justify-center text-center">
          <h2 className="font-display text-3xl md:text-6xl text-navy font-black uppercase leading-tight mb-6 md:mb-8 tracking-tighter">
            FOLLOW US<br />ON INSTAGRAM
          </h2>
          <a href="https://instagram.com/graciescafe45" target="_blank" className="hover:scale-110 transition-transform">
            <Instagram size={48} className="text-white" strokeWidth={1.5} />
          </a>
        </div>
      </div>

      {/* Bottom Ticker */}
      <Ticker className="!py-0.5" />
    </section>
  );
}
