import { motion } from 'motion/react';

export default function StoryAbout() {
  return (
    <section className="bg-[#284B52] py-16 px-6 md:py-20 md:px-12">
      <div className="max-w-[1100px] mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-white font-black text-3xl md:text-5xl uppercase tracking-tighter mb-6 md:mb-8"
        >
          OUR STORY
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-5 md:space-y-6 text-white/90 text-xs md:text-base leading-relaxed font-medium max-w-4xl"
        >
          <p>
            It started with a simple belief: that breakfast should be an experience, not just a meal. Gracie's Cafe was born from a passion for specialty coffee and beautifully presented food, right here in the heart of Forrestfield.
          </p>

          <p>
            We wanted to create more than just a place to eat. We wanted to build a garden sanctuary — a front yard for the community where locals could gather, celebrate, and relax. Whether you're coming in for a post-hike coffee or bringing the whole family (including the dog!) for a Sunday brunch, we are here to welcome you with open arms.
          </p>

          <p>
            Our location next to Hillside Church offers a unique, peaceful setting that complements our menu of generous portions and high-quality ingredients. From our signature Smashed Avo to our perfectly poured lattes, every detail is crafted with care.
          </p>

          <p>
            Today, Gracie's Cafe is a beloved Forrestfield destination, known for its friendly service and consistent quality. We invite you to step into our garden, take a seat, and enjoy the best brunch experience in the hills.
          </p>

          <p>
            Welcome to Gracie's. The table is yours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
