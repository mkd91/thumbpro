// TUS DATOS PARA EL AVISO LEGAL Y LA POLÍTICA DE PRIVACIDAD
// Escribe cada uno entre las comillas. Mientras falte alguno, la web no enseña esas dos páginas.
export const titular = {
  nombre: '', // nombre y apellidos
  nif: '',
  domicilio: '', // calle, número, código postal y ciudad
  email: 'contactkubafx@gmail.com',
};

export const legalReady = Object.values(titular).every(Boolean);
