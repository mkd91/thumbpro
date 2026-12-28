# thumbpro.es

Web de ThumbPro+ en español (`/`), inglés (`/en`) y polaco (`/pl`), con una página por nicho (y una por juego dentro de gaming), otra por creador y un simulador de miniaturas. Hecha con React, Vite y Tailwind.

## Publicar

Cada cambio que entra en la rama `main` se publica solo en https://www.thumbpro.es (Vercel). Los cambios se preparan en otra rama y se unen a `main` cuando están aprobados.

## Estilo

El ambiente es un mismo azul a distintas intensidades: la página, las tarjetas, las líneas, las sombras y hasta los negros. Encima va el naranja del logo, solo en lo que hay que mirar: la palabra destacada, los números, las marcas y el plan más elegido. Los botones principales son azul noche. Los degradados van siempre de arriba abajo y del tono claro al oscuro. Como el ambiente es frío, las miniaturas (caras, rojos, amarillos) saltan hacia delante. Sin luces ni brillos alrededor de las cosas: la única luz es la naranja, suave, que entra por arriba en la tarjeta de Growth.

La web de antes de este cambio está guardada entera en la rama `copia/web-2026-12-27`.

## Dónde está cada cosa

| Qué | Archivo |
| --- | --- |
| Textos de la web en los tres idiomas | `src/data/translations.js` |
| Nichos del portfolio y sus páginas: nombres, textos, dirección y preguntas | `src/data/niches.js` |
| Páginas de cada juego: textos, dirección y preguntas | `src/data/games.js` |
| Carpetas y páginas de creadores, casos por canal, cifras, selección de portada y número de miniaturas | `src/data/data.js` |
| Simulador: textos y preguntas | `src/data/simulator.js` |
| Simulador: vídeos de alrededor y tamaños de YouTube | `src/simulator/data.js` |
| Títulos y descripciones para Google | `src/data/meta.js` |
| Colores (claro y oscuro), fondo y sombras | principio de `src/index.css` |
| Color de acento | `--signal`, `--signal-ink` (textos pequeños), `--accent` (degradado) y `--tint` (fondo de las pastillas); están dos veces (claro y oscuro) al principio de `src/index.css` |
| Tarjetas de los planes: tamaño de Growth y su luz naranja | `.plans`, `.plan` y `.plan-popular` en `src/index.css` |
| Degradados de los bloques grandes, las tarjetas, los botones y los bloques oscuros | `--slab`, `--card`, `--button` y `--panel-wash`, en el mismo sitio |
| Bloques de la cabecera y del contacto | `Slab` en `src/components/UI.jsx` y `.slab` en `src/index.css` |
| Líneas y cruces del fondo | `Rule` en `src/components/UI.jsx` y `.guides` / `.rule` en `src/index.css` |
| Antes y después | `src/sections/BeforeAfter.jsx` |
| Redes sociales del pie y botones de contacto directo | `social`, en `src/data/data.js` |
| Tira curva de miniaturas de la portada | `src/components/ArcStrip.jsx`; su tamaño, `--arc-w`, en `src/index.css` |
| Logo grande del pie, hecho de cruces: colores y efecto al pasar el ratón | `src/lib/wordmark.js` |
| Vídeos que se encienden en la feed oscura de la portada | `spotlight`, en `src/data/data.js`; el movimiento, en `src/sections/Feed.jsx` y `.feed` en `src/index.css` |
| Tarjeta de cada creador en la portada: titular | `headline`, en `creators` (`src/data/data.js`); la tarjeta, en `src/sections/Creators.jsx` |
| Carpeta de cristal de un creador (se abre al pasar el ratón) | `src/components/Folder.jsx`; sus colores, `colors` y `glass`, en `creators` (`src/data/data.js`) |
| Animación al entrar en una carpeta y al volver | `::view-transition` en `src/index.css` y el script de `index.html` |
| Escenas de «Así nace una miniatura» | `src/sections/Workflow.jsx`; las imágenes, en `public/proceso` |
| Precios: los tres planes y la tarjeta «A medida» | `src/sections/Pricing.jsx`; la tarjeta oscura del más elegido, `.plan-popular` en `src/index.css` |
| Frase subrayada en cada opinión | `key`, en `testimonials` (`src/data/translations.js`): tiene que ser un trozo exacto del texto |
| Animaciones al bajar | atributo `data-reveal` en cada sección; cuándo empiezan, `initReveal` en `src/lib/motion.js`; cómo se mueven, «WJAZD ELEMENTÓW» en `src/index.css` |
| Preguntas frecuentes: tarjetas y animación | `src/sections/FAQ.jsx` y `.qa` en `src/index.css` |
| Cuántas miniaturas salen antes de «Cargar más» | `STEP`, en `src/data/data.js` |
| Miniaturas | `public/miniaturas` |
| Imagen que sale al compartir un enlace (1200×630) | `public/og` |
| Dominio | `SITE_URL` en `src/data/seo.js` |

## Añadir miniaturas

Cada miniatura son cuatro archivos en `public/miniaturas`, sacados de la original de 1920×1080:

- `valorant-53-400.webp`, calidad 72
- `valorant-53-640.webp`, calidad 76
- `valorant-53-960.webp`, calidad 76
- `valorant-53-1600.avif`, calidad 58 (la que se ve al ampliar)

Después se añade ese número a su lista, en `games` o `galleries`, dentro de `src/data/data.js`. El orden de la lista es el de la web, así que las mejores van delante. La web no enseña cuántas hay de cada tema.

Si quitas una miniatura de juego de su lista, no borres sus archivos sin mirar antes las páginas de los creadores (`more`) y el simulador, que también las usan.

### Nichos

Los nichos son Finanzas, Tech & AI, Salud, Entretenimiento, Lifestyle, Vlogs, Educación, Noticias y Gaming. Sus miniaturas se llaman `finanzas-01`, `tech-01`, `salud-01`, `entretenimiento-01`, `lifestyle-01`, `vlog-01`, `educacion-01` y `noticias-01`.

- Un nicho sale en la web desde su primera miniatura. Hasta llenar la primera fila (`ROW`, tres) salen huecos con «Aquí va tu miniatura», que llevan al contacto.
- Los que están vacíos no salen en ningún lado. Hoy son Lifestyle, Educación y Noticias. Para verlos en una copia de prueba: `HUECOS=1 npm run build`.
- Mientras Lifestyle esté vacío, su dirección lleva a la portada (`redirects`, en `vercel.json`). Al ponerle miniaturas hay que quitar esas tres líneas.
- Con menos de tres, su página le pide a Google que espere (`noindex`) y no sale en el pie ni en el mapa. Al llegar a tres entra sola.
- Al llegar a tres también necesita su imagen para compartir en `public/og`.
- La portada enseña los nichos a partes iguales y deja a los juegos uno de cada tres sitios.
- Un nicho nuevo necesita sus textos en `src/data/niches.js` y su línea en `galleries`.
- Las miniaturas de juegos que van delante en la portada y en la página de gaming son las de `bestOfGames`.

## Añadir un antes y después

Las dos imágenes tienen que tener el mismo encuadre. Se guardan en `public/antes-despues`, en 1920×1080, 1200×675 y 640×360 (calidad 78):

- `4-antes-1920.webp`, `4-antes-1200.webp` y `4-antes-640.webp`
- `4-despues-1920.webp`, `4-despues-1200.webp`, `4-despues-640.webp` y además `4-despues-320.webp` para elegirla debajo

Después se añade `'4'` a `beforeAfter`, dentro de `src/data/data.js`. El orden de esa lista es el de la web.

## Añadir vídeos a un creador

En `creators`, dentro de `src/data/data.js`, cada vídeo lleva el código del enlace de YouTube (`videoId`), el título y las visitas. Las visitas se actualizan solas; las que se escriben ahí son por si YouTube no responde.

- Si la miniatura está en el portfolio, `img` es su nombre (`/miniaturas/valorant-07`) y hace falta también el tamaño `-1600.webp`.
- Sin `img`, la web enseña la miniatura que tiene YouTube.
- Las cinco primeras son las que salen en la carpeta (si hay menos, se completan con las de `more`), y la primera sale a todo el ancho en la página del creador.
- `more` son las demás miniaturas del portfolio hechas para ese canal, que salen debajo sin visitas.
- `made` es cuántas miniaturas se han hecho para él (por ejemplo, `1200` se ve como «+1.200 miniaturas»). Con `null` no sale nada.
- `quote` es una frase de su opinión. Si no hay, no sale ninguna.
- `headline` es el titular de su tarjeta en la portada. Las visitas y los suscriptores que lleva se ponen solos.
- En la tarjeta salen sus tres vídeos con más visitas.

Los casos de las páginas de juego salen de `channels` y pueden tener tres o cuatro vídeos.

Un creador nuevo necesita además su canal en `channels` o en `clients`, un logo en `public/canales` y su imagen para compartir en `public/og`.

## Simulador de miniaturas

Está en `/simulador-miniaturas`, `/en/thumbnail-simulator` y `/pl/symulator-miniatur`. La imagen no se sube a ningún sitio: se abre en el navegador de quien la prueba. Los tamaños están medidos en YouTube el 24/12/2026; si YouTube los cambia, se corrigen en `src/simulator/data.js` y `src/simulator/views.jsx`.

## Formulario de contacto

`api/contact.js` recibe el formulario y lo pasa a un script de Google (`google/contacto.gs`). El script lo apunta en una hoja de cálculo y lo manda por email, con las imágenes adjuntas y un botón para responder a esa persona.

Para conectarlo:

1. Crea una hoja de cálculo nueva en Google y abre **Extensiones › Apps Script**.
2. Borra lo que haya, pega `google/contacto.gs` entero y guarda.
3. Pulsa **Ejecutar** (con la función `preparar` elegida) y da los permisos. Llega un email de prueba y la hoja queda lista.
4. **Implementar › Nueva implementación**, tipo **Aplicación web**, ejecutar como **Yo**, acceso para **Cualquier usuario**.
5. Copia la dirección, que acaba en `/exec`, y ponla en `SHEET_URL`, dentro de `api/contact.js`.

Mientras `SHEET_URL` esté vacío, el formulario va a Formspree como antes y no deja adjuntar imágenes.

- El email que recibe los avisos es `AVISAR_A`, en el script.
- Si cambias el script, hay que publicarlo otra vez en **Implementar › Gestionar implementaciones** (lápiz › Versión: Nueva). La dirección sigue siendo la misma.

## Llamadas de 15 minutos

El formulario envía la petición con los días y el momento que marca el cliente. Para que reserven hora directamente, pon el enlace de la página de reservas de Google Calendar en `callUrl`, dentro de `src/data/data.js`.

## Visitas

Se miden con Umami, sin cookies. Pon el **Website ID** en `analytics`, dentro de `src/data/data.js`. Además de las visitas, cuenta los clics en «Pedir miniatura», en los planes, en la llamada y en X, y los formularios enviados (`src/lib/analytics.js`).

## Aviso legal y privacidad

Los datos del titular están en `src/data/titular.js`. Mientras falte alguno, esas dos páginas y sus enlaces no salen en la web. Los textos están en `src/data/legal.js`, en los tres idiomas. Si cambias qué datos se piden o qué servicios se usan, cambia también la política.

## Visualizaciones y suscriptores

`api/youtube-stats.js` pide las cifras a YouTube y las guarda 6 horas. Necesita la clave `YOUTUBE_API_KEY` en Vercel (Settings → Environment Variables). Si falla, la web enseña las cifras guardadas en `data.js`.

## Probar en local

```
npm install
npm run dev
```

`npm run build` genera las páginas en `dist`, además de `sitemap.xml`, `robots.txt` y la página 404.
