import React from 'react';
import { Slab, Roll } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

const NotFoundPage = () => {
  const { language, t } = useLanguage();

  return (
    <section className="relative">
      <Slab />
      <div className="container-site flex min-h-[80svh] flex-col items-center justify-center pt-24 text-center">
        <h1 className="display max-w-[14ch] text-[clamp(2.5rem,7vw,5.5rem)]">{t.notFound.title}</h1>
        <a href={pathFor(language)} className="btn-primary mt-10">
          <Roll>{t.notFound.link}</Roll>
        </a>
      </div>
    </section>
  );
};

export default NotFoundPage;
