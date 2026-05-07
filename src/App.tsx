/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import FindUs from './pages/FindUs';
import MenuPage from './pages/MenuPage';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <Router>
      <div className="relative font-sans text-cream selection:bg-amber selection:text-espresso antialiased overflow-x-hidden">
        {/* Global Grain Texture Overlay */}
        <div className="vintage-grain" />

        {/* Progress Bar */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-1 bg-amber z-[10001] origin-left"
          style={{ scaleX }}
        />

        {/* Components */}
        
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/findus" element={<FindUs />} />
            <Route path="/menu" element={<MenuPage />} />
          </Routes>
        </main>

        <Footer />

        {/* Dynamic Background Amber Bloom */}
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh] bg-amber/[0.02] rounded-full blur-[180px] pointer-events-none z-0" />
      </div>
    </Router>
  );
}
