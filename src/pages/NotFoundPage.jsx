import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

const NotFoundPage = () => {
  const { language, t } = useLanguage();

  return (
    <section className="container-site flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="display max-w-[14ch] text-[clamp(2.5rem,7vw,5.5rem)]">{t.notFound.title}</h1>
      <a href={pathFor(language)} className="btn-primary mt-10">
        {t.notFound.link}
      </a>
    </section>
  );
};

export default NotFoundPage;
