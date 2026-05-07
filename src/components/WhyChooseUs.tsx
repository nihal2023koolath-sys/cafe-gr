import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function WhyChooseUs() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={containerRef} className="relative min-h-[600px] flex items-center overflow-hidden font-sans">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0 scale-125">
        <motion.img 
          style={{ y }}
          src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAHj5n_t0FohI_D0ZJwYDORfRBH4sL0neRGellZEQoqVVRWtKjCG2Z0W562xntXpuOAsTYgxk1EFZzvLkzwlexNzVsAqwWdas5YTLhlJebu4yrzbwVRTZLDbmpkf0ziKQ3K-arlL0wMGSXF2=w1600" 
          alt="Gracie's Cafe Garden" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="font-ultra text-4xl md:text-6xl text-mustard mb-6 tracking-tight uppercase drop-shadow-lg">
              WHY <br /> CHOOSE US?
            </h2>
            
            <p className="text-white/90 text-lg md:text-xl leading-relaxed font-medium drop-shadow-md max-w-lg">
              At GRACIE'S CAFE, we don't just serve brunch; we curate an experience. 
              From our specialty coffee to the beautifully presented plates, 
              our garden sanctuary is designed for families, friends, and anyone 
              seeking a peaceful moment in the heart of Forrestfield.
            </p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-10"
            >
              <div className="h-1 w-20 bg-mustard rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
