import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const menuData: Record<string, { name: string; price: string; description?: string; soldOut?: boolean }[]> = {
  'BREAKFAST': [
    { name: "Bacon & Eggs", price: "21.00" }, { name: "Egg Benedict", price: "19.00" },
    { name: "Smashed Avo", price: "28.00" }, { name: "French Toast", price: "18.50" },
    { name: "Big Breakfast", price: "29.00" }
  ],
  'HEALTHY': [
    { name: "Coconut Sago", price: "18.00" }, { name: "Vegan Brekkie", price: "26.00" }
  ],
  'MAINS': [
    { name: "Pork Schnitzel", price: "22.00" }, { name: "Beef Burger", price: "22.00" },
    { name: "Chicken Burger", price: "21.50" }, { name: "Seafood Basket", price: "8.50" },
    { name: "Mushroom Toastie", price: "10.00" }
  ],
  'COFFEE': [
    { name: "Espresso", price: "4.50" }, { name: "Flat White", price: "5.50" },
    { name: "Iced Latte", price: "6.50" }, { name: "Cappuccino", price: "5.50" }
  ]
};

const categories = Object.keys(menuData);

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section id="menu" className="slant-section bg-mint before:bg-white after:bg-white py-40 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-7xl md:text-9xl text-navy font-black uppercase leading-none mb-6">
            NOSH <span className="text-tomato italic">& SIP.</span>
          </h2>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-10 py-4 font-display text-lg uppercase tracking-widest transition-all duration-300 rounded-full border-4 border-navy ${
                  activeCategory === cat 
                  ? 'bg-mustard text-navy shadow-[6px_6px_0_0_#1B2D41] -translate-y-1' 
                  : 'bg-white text-navy hover:bg-gooseberry shadow-[4px_4px_0_0_#1B2D41]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="bg-navy border-8 border-navy rounded-[60px] p-8 md:p-20 shadow-[20px_20px_0_0_#E65C41] relative overflow-hidden text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-16"
            >
              {menuData[activeCategory].map((item) => (
                <div key={item.name} className={`group flex flex-col gap-4 ${item.soldOut ? 'opacity-50' : ''}`}>
                  <div className="flex justify-between items-baseline gap-4">
                    <div className="flex items-center gap-4">
                      <h3 className="font-display font-black text-3xl md:text-4xl group-hover:text-mustard transition-colors duration-300 uppercase tracking-tighter">
                        {item.name}
                      </h3>
                      {item.soldOut && (
                        <span className="bg-white text-black text-[10px] px-2 py-0.5 rounded font-black">SOLD OUT</span>
                      )}
                    </div>
                    <div className="flex-1 border-b-4 border-white/10 mb-2" />
                    <span className="font-display font-black text-tomato text-3xl">{item.price}</span>
                  </div>
                  {item.description && (
                    <p className="font-sans text-white/50 text-xl font-medium leading-tight pr-8">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
