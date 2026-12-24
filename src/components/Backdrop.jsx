import React from 'react';

// Tło całej strony: nieruchome, więc nic nie kosztuje przy przewijaniu
const Backdrop = () => (
  <>
    <div aria-hidden="true" className="page-bg pointer-events-none fixed inset-0 -z-20" />
    <div aria-hidden="true" className="guides pointer-events-none absolute inset-0 -z-10" />
  </>
);

export default Backdrop;
