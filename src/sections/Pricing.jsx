import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Box, Crown } from 'lucide-react';
import { Section, SectionHeader, cn } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const Services = () => {
  const { t } = useLanguage();

  // Funkcja obsługująca kliknięcie "Zamów"
  const handleOrder = (packageName) => {
    // 1. Wysyłamy zdarzenie "wybór pakietu"
    // To taki nasz wewnętrzny sygnał, który Contact.jsx usłyszy
    const event = new CustomEvent('selectPackage', { detail: packageName });
    window.dispatchEvent(event);

    // 2. Przewijamy do kontaktu
    const contactSection = document.getElementById('kontakt');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const servicesData = [
    {
      title: t.services.express.title,
      price: "€25",
      description: t.services.express.desc,
      icon: <Zap className="text-violet-500" size={24} />,
      features: t.services.express.features,
      buttonText: t.services.express.btn,
      popular: false
    },
    {
      title: t.services.basic.title,
      price: "€115",
      oldPrice: "€150",
      description: t.services.basic.desc,
      icon: <Box className="text-violet-500" size={24} />,
      features: t.services.basic.features,
      buttonText: t.services.basic.btn,
      popular: false
    },
    {
      title: t.services.pro.title,
      price: "€189",
      oldPrice: "€250",
      description: t.services.pro.desc,
      icon: <Zap className="text-violet-400" size={24} />,
      features: t.services.pro.features,
      buttonText: t.services.pro.btn,
      popular: true
    },
    {
      // Tutaj trick: Tytuł jest obiektem React, więc dla funkcji handleOrder
      // musimy podać czysty tekst "Pack ThumbPro+" ręcznie
      title: (
        <>
          Pack{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400">
            ThumbPro+
          </span>
        </>
      ),
      rawTitle: "Pack ThumbPro+", // Dodatkowe pole dla funkcji handleOrder
      price: "Consultar",
      description: t.services.sub.desc,
      icon: <Crown className="text-violet-500" size={24} />,
      features: t.services.sub.features,
      buttonText: t.services.sub.btn,
      popular: false
    }
  ];

  return (
    <Section id="usługi" className="bg-transparent">
      <SectionHeader 
        title={t.services.title} 
        subtitle={t.services.subtitle} 
      />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 40px -15px rgba(139, 92, 246, 0.25), 0 0 25px -5px rgba(6, 182, 212, 0.15)",
                transition: { duration: 0.3 }
              }}
              className={cn(
                "group relative flex flex-col p-8 rounded-3xl transition-all duration-300 cursor-default",
                "bg-white dark:bg-[#0f1115]", 
                service.popular 
                  ? "border-violet-500/50 shadow-[0_0_25px_rgba(139,92,246,0.15)] z-10" 
                  : "border border-slate-200 dark:border-white/5 shadow-xl dark:shadow-none hover:border-violet-500/30"
              )}
            >
              {service.popular && (
                <div className="absolute -top-4 right-8 bg-violet-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg z-20">
                  Popular
                </div>
              )}

              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-6 group-hover:bg-violet-500/10 transition-colors">
                <div className="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                  {service.icon}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 transition-colors">
                {/* Renderujemy normalny tytuł (z gradientem dla Pro+) */}
                {service.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 transition-colors">{service.description}</p>

              <div className="mb-8 font-black text-slate-900 dark:text-white transition-colors">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl">{service.price}</span>
                  {service.oldPrice && (
                    <span className="text-lg text-slate-400 dark:text-slate-500 line-through font-normal">{service.oldPrice}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {service.features && service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0 shadow-[0_0_5px_rgba(139,92,246,0.5)]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button 
                // ZMIANA: Przekazujemy rawTitle (jeśli istnieje) lub zwykły tytuł
                onClick={() => handleOrder(service.rawTitle || service.title)}
                
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "w-full py-4 rounded-xl font-bold transition-all duration-300",
                  service.popular
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40"
                    : "bg-slate-100 text-slate-900 hover:bg-violet-600 hover:text-white dark:bg-white/5 dark:text-white dark:border dark:border-white/10 dark:hover:bg-violet-600 dark:hover:border-violet-600"
                )}
              >
                {service.buttonText}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Services;