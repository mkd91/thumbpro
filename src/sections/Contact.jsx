import React, { useState, useEffect } from 'react'; // Dodane useEffect
import { motion } from 'framer-motion';
import { Mail, Instagram, Send, CheckCircle2 } from 'lucide-react';
import { Section, Button } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const XLogo = ({ size = 22, className }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const Contact = () => {
  const { t, language } = useLanguage(); // Pobieramy 'language' żeby wiedzieć czy po ES czy EN pisać
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isFocused, setIsFocused] = useState(null);

  // ZMIANA: Odbieranie sygnału z Cennika
  useEffect(() => {
    const handlePackageSelect = (e) => {
      const packageName = e.detail;
      
      // Tekst w zależności od języka
      const text = language === 'es' 
        ? `Hola, me gustaría solicitar el ${packageName}. Me gustaría saber más detalles sobre...`
        : `Hi, I would like to order the ${packageName}. I would like to know more details about...`;

      setFormState(prev => ({
        ...prev,
        message: text
      }));

      // Opcjonalnie: ustawiamy focus na pole wiadomości
      setIsFocused('message');
    };

    window.addEventListener('selectPackage', handlePackageSelect);
    
    // Sprzątanie po sobie (żeby nie nasłuchiwać podwójnie)
    return () => window.removeEventListener('selectPackage', handlePackageSelect);
  }, [language]); // Odśwież jeśli zmieni się język

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t.contact.form.success);
  };

  const socialLinks = [
    { 
      icon: XLogo, 
      href: "https://x.com/TWOJA_NAZWA", 
      color: "hover:text-black dark:hover:text-white" 
    },
    { 
      icon: Instagram, 
      href: "https://instagram.com/TWOJA_NAZWA", 
      color: "hover:text-pink-500" 
    },
    { 
      icon: Mail, 
      href: "mailto:twoj_email@example.com", 
      color: "hover:text-violet-500" 
    },
  ];

  return (
    <Section id="kontakt" className="relative">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEWA STRONA */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-cyan-100 dark:bg-white/5 border border-cyan-200 dark:border-white/10 text-cyan-700 dark:text-cyan-400 text-sm font-semibold mb-6">
              {t.contact.badge}
            </span>
            
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight transition-colors">
              {t.contact.title1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 dark:from-violet-400 dark:via-blue-400 dark:to-cyan-400">
                {t.contact.title2}
              </span>
            </h2>
            
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed max-w-lg transition-colors">
              {t.contact.desc}
            </p>

            <div className="space-y-4 mb-10">
              {t.contact.checklist.map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 transition-colors">
                  <CheckCircle2 size={20} className="text-violet-600 dark:text-violet-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 bg-white border border-slate-200 dark:bg-white/5 dark:border-white/5 rounded-xl text-slate-500 dark:text-slate-400 transition-all duration-300 hover:scale-110 shadow-sm dark:shadow-none hover:bg-slate-50 dark:hover:bg-white/10 ${social.color}`}
                >
                  <social.icon size={22} />
                </a>
              ))}
            </div>
          </motion.div>
          
          {/* PRAWA STRONA - Formularz */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl transition-colors duration-300">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {['name', 'email', 'message'].map((field) => (
                  <div key={field} className="space-y-2 group">
                    <label className="text-sm font-medium text-slate-600 dark:text-slate-400 ml-1 group-focus-within:text-cyan-600 dark:group-focus-within:text-cyan-400 transition-colors capitalize">
                      {field === 'message' ? t.contact.form.message : (field === 'name' ? t.contact.form.name : t.contact.form.email)}
                    </label>
                    <div className={`relative transition-all duration-300 rounded-xl p-[1px] ${isFocused === field ? 'bg-gradient-to-r from-violet-500 to-cyan-400' : 'bg-slate-200 dark:bg-white/10'}`}>
                      {field === 'message' ? (
                        <textarea 
                          rows={4} 
                          // ZMIANA: value jest teraz sterowane przez stan (który wypełniamy automatycznie)
                          value={formState.message}
                          placeholder={t.contact.form.messagePlaceholder}
                          className="w-full bg-white dark:bg-[#0a0a0f] text-slate-900 dark:text-white rounded-[11px] px-4 py-3 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600 resize-none transition-colors"
                          onFocus={() => setIsFocused(field)}
                          onBlur={() => setIsFocused(null)}
                          onChange={(e) => setFormState({...formState, [field]: e.target.value})}
                        />
                      ) : (
                        <input 
                          type={field === 'email' ? 'email' : 'text'}
                          value={field === 'name' ? formState.name : formState.email}
                          placeholder={field === 'name' ? t.contact.form.namePlaceholder : t.contact.form.emailPlaceholder}
                          className="w-full bg-white dark:bg-[#0a0a0f] text-slate-900 dark:text-white rounded-[11px] px-4 py-3 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-colors"
                          onFocus={() => setIsFocused(field)}
                          onBlur={() => setIsFocused(null)}
                          onChange={(e) => setFormState({...formState, [field]: e.target.value})}
                        />
                      )}
                    </div>
                  </div>
                ))}

                <Button className="w-full py-4 text-base group overflow-hidden relative">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {t.contact.form.btn}
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                </Button>

                <p className="text-center text-xs text-slate-500 mt-4">
                  {t.contact.disclaimer}
                </p>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </Section>
  );
};

export default Contact;