import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export default function MenuPage() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const menuData = [
    { 
      title: 'BREAKFAST & BRUNCH', 
      color: '#F4B942',
      items: [
        { name: 'Bacon & Eggs (your way)', price: '21.00', desc: 'Crispy bacon and eggs cooked to your preference.', nonVeg: true },
        { name: 'Egg Benedict', price: '19.00', desc: 'Choice of ham, bacon, or smoked salmon with hollandaise.', nonVeg: true },
        { name: 'Smashed Avo, Egg & Chorizo', price: '28.00', desc: 'Creamy avocado on toast with spicy chorizo and a poached egg.', nonVeg: true },
        { name: 'French Brioche Toast', price: '18.50', desc: 'Fluffy brioche soaked in custard, served with seasonal fruits.', veg: true },
        { name: 'Big Breakfast', price: '29.00', desc: 'The ultimate morning spread with all the trimmings.', nonVeg: true }
      ]
    },
    { 
      title: 'LIGHT & HEALTHY', 
      color: '#00A59A',
      items: [
        { name: 'Coconut Sago Granola', price: '18.00', desc: 'Fruits, nuts, seeds, and crunchy granola with coconut sago.', veg: true },
        { name: 'Vegan Brekkie', price: '26.00', desc: 'A hearty plant-based breakfast with roasted veggies and avocado.', veg: true }
      ]
    },
    { 
      title: 'LUNCH & MAINS', 
      color: '#E65C41',
      items: [
        { name: 'Pork Schnitzel', price: '22.00', desc: 'Golden breaded schnitzel served with a fresh side salad.', nonVeg: true },
        { name: 'Beef Burger & Fries', price: '22.00', desc: 'Juicy beef patty with all the fixings and crispy fries.', nonVeg: true },
        { name: 'Buttermilk Chicken Burger', price: '21.50', desc: 'Crispy chicken breast with zesty slaw and house-made sauce.', nonVeg: true },
        { name: 'Seafood Basket', price: '8.50', desc: 'A selection of fried seafood served with tartar sauce.', nonVeg: true },
        { name: 'Mushroom Toastie', price: '10.00', desc: 'Sautéed mushrooms and melted cheese on sourdough.', veg: true }
      ]
    },
    { 
      title: 'KIDS MEALS', 
      color: '#015B32',
      items: [
        { name: 'Kids Meal', price: '12.00', desc: 'A perfectly sized portion for the little ones.', childFriendly: true }
      ]
    },
    { 
      title: 'COFFEE & DRINKS', 
      color: '#1B2B33',
      items: [
        { name: 'Specialty Espresso', price: '4.50', desc: 'Rich and full-bodied extracted coffee.', veg: true },
        { name: 'Flat White', price: '5.50', desc: 'The classic Australian smooth coffee experience.', veg: true },
        { name: 'Iced Latte', price: '6.50', desc: 'Refreshing chilled espresso over creamy milk.', veg: true }
      ]
    }
  ];

  const toggleCategory = (title: string) => {
    setExpandedCategory(expandedCategory === title ? null : title);
  };

  return (
    <div className="min-h-screen bg-[#ede7d8] flex flex-col">
      {/* Back to Home Button */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed top-24 left-8 z-[100] pointer-events-auto"
      >
        <Link 
          to="/"
          className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm border-2 border-black rounded-full font-ultra text-[10px] md:text-sm uppercase tracking-widest hover:bg-mustard transition-colors shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
        >
          <ChevronLeft size={16} /> BACK TO HOME
        </Link>
      </motion.div>

      {/* Top Ticker Banner */}
      <div className="bg-tomato border-b border-black overflow-hidden py-3">
         <motion.div 
           initial={{ x: 0 }}
           animate={{ x: "-50%" }}
           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
           className="whitespace-nowrap flex text-white font-sans text-xl md:text-3xl font-black uppercase tracking-tighter"
         >
            {[...Array(20)].map((_, i) => (
              <span key={i} className="px-12">
                GRACIE'S CAFE MENU • CRAFTED WITH LOVE • SINCE 2024
              </span>
            ))}
         </motion.div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center py-20 md:py-32 relative overflow-hidden bg-mustard border-b border-black">
        <h1 className="font-sans text-5xl md:text-9xl text-white font-black uppercase tracking-tighter leading-none text-center">
          GRACIE'S
        </h1>
        <span className="font-sans text-4xl md:text-7xl text-navy absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[-10%] select-none z-10 font-bold uppercase tracking-widest bg-mustard px-4">
          MENU
        </span>
      </div>

      {/* Menu List */}
      <div className="flex-grow">
        {menuData.map((cat) => (
          <div key={cat.title} className="border-b border-black last:border-b-0">
            <button
              onClick={() => toggleCategory(cat.title)}
              style={{ backgroundColor: cat.color }}
              className="w-full flex items-center py-12 px-8 md:px-16 text-white hover:brightness-95 transition-all group"
            >
              <span className="font-sans text-2xl md:text-4xl font-bold mr-8 text-white">
                {expandedCategory === cat.title ? '−' : '+'}
              </span>
              <h2 className="font-sans text-3xl md:text-6xl font-black uppercase tracking-tighter text-left group-hover:translate-x-2 transition-transform">
                {cat.title}
              </h2>
            </button>
            
            <AnimatePresence>
              {expandedCategory === cat.title && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={{ backgroundColor: cat.color }}
                  className="overflow-hidden border-t-2 border-black/10 relative"
                >
                  <div className="py-20 px-8 md:px-32 max-w-6xl mx-auto space-y-16">
                    <div className="space-y-12">
                      {cat.items.map((item) => (
                        <div key={item.name} className="relative border-b-2 border-white/20 pb-8 last:border-b-0">
                          <div className="flex justify-between items-end mb-4">
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center gap-4">
                                <h4 className={`font-sans text-2xl md:text-4xl font-black uppercase tracking-tighter leading-none ${item.soldOut ? 'text-white/40' : 'text-white'}`}>
                                  {item.name}
                                </h4>
                                {item.soldOut && (
                                  <span className="bg-white text-black text-[10px] md:text-xs px-2 py-0.5 rounded font-black tracking-tighter">
                                    SOLD OUT
                                  </span>
                                )}
                                {item.veg && <div className="w-4 h-4 bg-green-400 rounded-full border-2 border-white" />}
                                {item.nonVeg && <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-white" />}
                              </div>
                              <p className="font-sans text-base md:text-xl text-white/90 font-medium tracking-tight max-w-2xl italic">
                                {item.desc}
                              </p>
                            </div>
                            
                            <div className={`flex items-center shrink-0 ${item.soldOut ? 'opacity-40' : ''}`}>
                              <span className="font-sans text-2xl md:text-4xl font-black text-white tracking-tighter">
                                {item.price}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

    </div>
  );
}
