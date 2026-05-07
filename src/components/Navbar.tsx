import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Coffee, Smile } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT US', href: '/about' },
    { name: 'FIND US', href: '/findus' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        scrolled ? 'bg-white py-4 shadow-[0_8px_0_0_rgba(27,45,65,0.1)]' : 'bg-white/90 backdrop-blur-sm py-6'
      } border-b-4 border-navy`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link 
          to="/"
          className="flex items-center gap-3 group"
        >
          <div className="w-12 h-12 bg-tomato rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 border-4 border-navy shadow-[4px_4px_0_0_#1B2D41]">
            <Smile className="text-white w-8 h-8" />
          </div>
          <span className="font-dancing text-3xl md:text-5xl text-navy lowercase italic">
            gracie's <span className="text-tomato inline-block transform -rotate-1">cafe</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12 font-black">
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              to={link.href}
              className={`font-display text-sm tracking-widest transition-all relative group ${
                location.pathname === link.href ? 'text-tomato' : 'text-navy/60 hover:text-navy'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-2 left-0 h-1.5 bg-tomato transition-all duration-300 group-hover:w-full ${
                location.pathname === link.href ? 'w-full' : 'w-0'
              }`} />
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
           <a
            href="tel:+61893595444"
            className="px-8 py-3 bg-navy text-white text-sm font-display font-black rounded-full hover:bg-tomato transition-all duration-300 border-4 border-navy shadow-[4px_4px_0_0_rgba(0,0,0,0.1)] active:scale-95"
          >
            BOOK A TABLE
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-navy p-2 bg-white rounded-full border-2 border-navy transition-transform active:scale-90 shadow-[4px_4px_0_0_rgba(27,45,65,0.1)]"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-mint border-b-4 border-navy"
          >
            <div className="px-6 py-10 flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="font-display text-4xl font-black text-navy hover:text-tomato transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="tel:+61893595444"
                className="w-full py-5 bg-tomato text-white text-xl font-black rounded-full border-4 border-navy shadow-[6px_6px_0_0_#1B2D41]"
              >
                RESERVE NOW
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
