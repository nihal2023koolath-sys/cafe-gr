import { motion } from 'motion/react';

interface TickerProps {
  className?: string;
}

export default function Ticker({ className = "" }: TickerProps) {
  return (
    <div className={`w-full py-1 bg-white text-black overflow-hidden flex items-center z-[50] relative ${className}`}>
      <motion.div
        animate={{ x: [0, -3200] }}
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex whitespace-nowrap gap-12"
      >
        {[...Array(20)].map((_, i) => (
          <span 
            key={i} 
            className="font-sans text-3xl md:text-5xl font-[900] uppercase tracking-tighter leading-none py-1"
          >
            COZY GARDEN CAFE • SPECIALTY COFFEE • FRESH BRUNCH • DOG FRIENDLY
          </span>
        ))}
      </motion.div>
    </div>
  );
}
