import React from 'react';
import { Words } from './UI';

// Zdanie klienta dużymi literami (całe opinie są na stronie głównej)
const Quote = ({ text, name }) => (
  <figure className="mx-auto max-w-3xl text-center">
    <blockquote data-reveal="words" className="title text-[clamp(1.5rem,3vw,2.25rem)] text-paper">
      <Words text={`“${text}”`} />
    </blockquote>
    <figcaption data-reveal style={{ '--wait': '500ms' }} className="mt-5 text-paper-dim">{name}</figcaption>
  </figure>
);

export default Quote;
