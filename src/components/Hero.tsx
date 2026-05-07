import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Menu as MenuIcon, X } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT US', href: '/about' },
    { name: 'FIND US', href: '/findus' },
    { name: 'ORDER ONLINE', href: '#' },
  ];

  return (
    <section ref={containerRef} className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Video with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-[110%] object-cover"
        >
          <source 
            src="https://www.image2url.com/r2/default/videos/1776849143080-693a6470-4450-4df7-9eea-e0b3c53b126a.mp4" 
            type="video/mp4" 
          />
        </video>
        {/* Simple Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-start pt-4 md:pt-6 px-6">
        
        {/* Top Header Section (Logo + Nav) */}
        <div className="flex flex-col items-start lg:items-center gap-y-4 md:gap-y-6 w-full max-w-7xl">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full lg:w-auto mt-2 lg:mt-0"
          >
            <Link to="/" className="font-dancing text-[24px] md:text-[48px] text-white drop-shadow-lg tracking-widest block italic lowercase text-left lg:text-center">
              gracie's cafe.
            </Link>
          </motion.div>

          {/* Desktop Navigation Group */}
          <nav className="hidden lg:flex items-center justify-center gap-x-10">
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + (0.1 * idx) }}
              >
                <Link
                  to={link.href}
                  className={`font-ultra text-[12px] transition-colors tracking-widest uppercase drop-shadow-md ${
                    link.name === 'HOME' ? 'text-mustard' : 'text-white hover:text-mustard'
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Mobile Menu Button - Visible Only on Mobile */}
          <div className="lg:hidden absolute top-8 right-8">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="text-white p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <MenuIcon size={28} />
            </button>
          </div>
        </div>

        {/* Center Content Section */}
        <div className="flex-grow flex flex-col items-center justify-center -mt-16 md:-mt-24 max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="font-dancing text-[60px] md:text-[104px] text-white leading-none drop-shadow-2xl italic select-none mb-6"
          >
            Hello!
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center space-y-10"
          >
            <p className="text-white/90 text-[16px] md:text-[18px] font-sans tracking-wide leading-relaxed max-w-xl px-4 drop-shadow-lg mx-auto">
              Welcome to Gracie's Cafe—a cozy, garden-inspired sanctuary serving high-quality specialty coffee, 
              beautifully presented brunch, and generous portions in the heart of Forrestfield.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/menu"
                className="px-8 py-4 bg-white text-navy font-display font-black rounded-full hover:bg-mustard transition-all duration-300 shadow-[6px_6px_0_0_#000] active:scale-95 uppercase tracking-widest text-sm"
              >
                View Menu
              </Link>
              <a
                href="tel:+61893595444"
                className="px-8 py-4 bg-tomato text-white font-display font-black rounded-full hover:bg-white hover:text-tomato transition-all duration-300 border-4 border-white shadow-[6px_6px_0_0_#000] active:scale-95 uppercase tracking-widest text-sm"
              >
                Reserve Now
              </a>
            </div>
          </motion.div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] lg:hidden"
              />
              {/* Drawer */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 h-full w-[70vw] max-w-[280px] bg-navy z-[101] lg:hidden shadow-2xl p-8 flex flex-col border-l border-white/5"
              >
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
                
                <div className="flex flex-col gap-6 mt-12">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * idx }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="font-display text-xl text-white font-bold hover:text-mustard transition-colors tracking-widest uppercase"
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-auto pt-8 border-t border-white/5">
                  <span className="font-dancing text-3xl text-white/30 uppercase tracking-widest italic">gracie's cafe</span>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
