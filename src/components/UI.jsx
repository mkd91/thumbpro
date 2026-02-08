import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Główny przycisk
export const Button = ({ children, variant = 'primary', className, ...props }) => {
  const baseStyles = "px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg";
  const variants = {
    primary: "bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white shadow-violet-500/20 hover:shadow-violet-500/40",
    outline: "bg-transparent border border-white/20 hover:bg-white/10 text-white",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
};

// Wrapper sekcji
export const Section = ({ children, id, className }) => (
  <section 
    id={id} 
    className={cn("py-20 md:py-32 relative bg-transparent", className)}
  >
    {children}
  </section>
);

// Nagłówek sekcji
export const SectionHeader = ({ title, subtitle }) => (
  <div className="text-center mb-16 max-w-3xl mx-auto px-4">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-5xl font-bold mb-4"
    >
      <span className="text-gradient">{title}</span>
    </motion.h2>
    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-slate-400 text-lg"
    >
      {subtitle}
    </motion.p>
  </div>
);

// Karta
export const Card = ({ children, className, hover = true }) => (
  <motion.div
    whileHover={hover ? { y: -10 } : {}}
    className={cn("glass-card rounded-2xl p-6 md:p-8", className)}
  >
    {children}
  </motion.div>
);

export const StaggerContainer = ({ children, className, delay = 0.1 }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: delay,
        delayChildren: 0.2, // opóźnienie startu całej sekcji
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// 2. Element wewnątrz StaggerContainer (pojedyncza karta)
export const StaggerItem = ({ children, className }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
};

// 3. Prosty Reveal (dla nagłówków lub pojedynczych sekcji)
export const Reveal = ({ children, width = "100%", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay: delay }}
    style={{ width }}
  >
    {children}
  </motion.div>
);