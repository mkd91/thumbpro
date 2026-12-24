import React from 'react';

// Linie pomocnicze na całą wysokość strony, tuż za brzegami treści. Pod nimi leżą poświaty (Glow w UI.jsx),
// a na samym spodzie kolor strony (`html` w index.css). Nic z tego się nie rusza, więc nie spowalnia przewijania.
const Backdrop = () => <div aria-hidden="true" className="guides pointer-events-none absolute inset-0 -z-10" />;

export default Backdrop;
