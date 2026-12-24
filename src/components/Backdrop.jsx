import React from 'react';

// Dwie pionowe linie na całą wysokość strony, tuż za brzegami treści. Poziome, z krzyżykami, dokłada każda sekcja
// (Rule w UI.jsx). Kolor strony: `html` w index.css. Nic z tego się nie rusza, więc nie spowalnia przewijania.
const Backdrop = () => <div aria-hidden="true" className="guides pointer-events-none absolute inset-0 -z-10" />;

export default Backdrop;
