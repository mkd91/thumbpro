import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Youtube, Twitch, Instagram } from 'lucide-react';
import { Section, SectionHeader } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

// Ikona X (Logo)
const XLogo = ({ size = 18, className }) => (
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

const Testimonials = () => {
  const { t } = useLanguage();

  const staticData = [
    {
      handle: "@StarWraith",
      image: "/projects/StarWraith.webp",
      rating: 5,
      socials: [
        { icon: Youtube, url: "https://www.youtube.com/@iamStarWraith" },
        { icon: Twitch, url: "https://www.twitch.tv/starwraith" },
        { icon: XLogo, url: "https://x.com/StarWraith" }
      ]
    },
    {
      handle: "@Toniki",
      image: "/projects/toniki_avatar.webp",
      rating: 5,
      socials: [
        { icon: Youtube, url: "https://www.youtube.com/@Toniki" },
        { icon: Twitch, url: "https://www.twitch.tv/toniki" },
        { icon: XLogo, url: "https://x.com/Toniki20" }
      ]
    },
    {
      handle: "@Black",
      image: "/projects/black.webp",
      rating: 5,
      socials: [
        { icon: Youtube, url: "https://www.youtube.com/@BlackValorantenEspa%C3%B1ol" },
        { icon: Twitch, url: "https://www.twitch.tv/blackelespanolito" },
        { icon: XLogo, url: "https://x.com/BlackEspanolito" }
      ]
    }
  ];

  return (
    <Section id="opinie" className="bg-transparent">
      <SectionHeader 
        title={t.testimonials.title} 
        subtitle={t.testimonials.subtitle} 
      />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.reviews.map((review, index) => {
            const data = staticData[index];

            return (
              <motion.div
                key={index}
                // ZMIANA 1: Wejście - delikatne przybliżenie zamiast ruchu w górę
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }} // Lekki margines, żeby animacja startowała później
                transition={{ duration: 0.1, ease: "easeOut", delay: index * 0.1 }} // Płynne, wolniejsze przejście z opóźnieniem dla każdej karty
                
                // ZMIANA 2: Hover - delikatny glow w kolorach strony
                whileHover={{ 
                  scale: 1.01, // Minimalne powiększenie
                  // Cień: mieszanka fioletu (rgba(139, 92, 246)) i cyjanu (rgba(6, 182, 212))
                  boxShadow: "0 20px 40px -15px rgba(139, 92, 246, 0.25), 0 0 25px -5px rgba(6, 182, 212, 0.15)",
                  transition: { duration: 0.3 }
                }}
                className="relative p-8 rounded-3xl bg-white dark:bg-[#0f1115] border border-slate-200 dark:border-white/5 flex flex-col h-full shadow-lg dark:shadow-none transition-colors duration-300 cursor-default"
              >
                <div className="absolute top-6 right-8 text-slate-100 dark:text-white/10 transition-colors">
                  <Quote size={48} />
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-violet-600 flex items-center justify-center text-white font-bold overflow-hidden border-2 border-violet-500/20">
                    {data.image.length > 2 ? (
                      <img src={data.image} alt={review.name} className="w-full h-full object-cover" />
                    ) : (
                      <span>{data.image}</span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-slate-900 dark:text-white font-bold transition-colors">{review.name}</h4>
                    <p className="text-xs text-slate-500">{review.role}</p>
                    <p className="text-xs text-violet-500">{data.handle}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-6">
                  {[...Array(data.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-violet-500 text-violet-500" />
                  ))}
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-8 flex-grow transition-colors">
                  "{review.text}"
                </p>

                <div className="flex gap-4 pt-6 border-t border-slate-100 dark:border-white/5 transition-colors">
                  {data.socials.map((social, i) => (
                    <a 
                      key={i} 
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-50 dark:bg-white/5 text-slate-400 hover:text-violet-500 hover:scale-110 transition-all cursor-pointer"
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;