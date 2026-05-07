import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';

export default function MenuBanner() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0 scale-110">
        <motion.img 
          style={{ y }}
          src="https://i.ibb.co/1GxQsD8P/image.png" 
          alt="Menu Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Overlay for better button contrast if needed, although user didn't ask, but good practice */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="relative z-10 text-center">
        <Link 
          to="/menu"
          className="group relative inline-block px-12 py-5 bg-tomato text-white font-ultra text-2xl md:text-4xl rounded-xl shadow-[0_8px_0_0_#b4402a] hover:translate-y-[2px] hover:shadow-[0_6px_0_0_#b4402a] active:translate-y-[8px] active:shadow-none transition-all uppercase tracking-tighter"
        >
          VIEW MENU
        </Link>
      </div>
    </section>
  );
}
