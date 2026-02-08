import React from 'react';
import { motion } from 'framer-motion';

const BackgroundEffect = () => {
  const particles = Array.from({ length: 40 });

  return (
    // ZMIANA: Tło zmienia się z bg-slate-50 (jasne) na bg-[#0a0a0f] (ciemne)
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-50 dark:bg-[#0a0a0f] transition-colors duration-300">
      
      {/* DUŻE GRADIENTY */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        // ZMIANA: Kolory gradientów nieco delikatniejsze w Light Mode
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-violet-400/20 dark:bg-violet-600/20 rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], x: [0, -50, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-blue-400/20 dark:bg-blue-600/20 rounded-full blur-[150px]"
      />

      {/* MAŁE KROPKI (Particles) */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: Math.random() * 100 + "%", y: Math.random() * 100 + "%" }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 5 }}
          // ZMIANA: Kropki są ciemne (slate-300) na jasnym tle i białe w trybie ciemnym
          className="absolute w-[3px] h-[3px] rounded-full bg-slate-300 dark:bg-white shadow-[0_0_8px_rgba(139,92,246,0.5)]"
        />
      ))}
    </div>
  );
};

export default BackgroundEffect;