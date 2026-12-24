# thumbpro.es

Web de ThumbPro+ en español (`/`), inglés (`/en`) y polaco (`/pl`), con una página por juego y otra por creador. Hecha con React, Vite y Tailwind.

## Publicar

Cada cambio que entra en la rama `main` se publica solo en https://www.thumbpro.es (Vercel). Los cambios se preparan en otra rama y se unen a `main` cuando están aprobados.

## Dónde está cada cosa

| Qué | Archivo |
| --- | --- |
| Textos de la web en los tres idiomas | `src/data/translations.js` |
| Páginas de cada juego: textos, dirección y preguntas | `src/data/games.js` |
| Carpetas y páginas de creadores, casos por canal, cifras, selección de portada y número de miniaturas | `src/data/data.js` |
| Títulos y descripciones para Google | `src/data/meta.js` |
| Colores (claro y oscuro), degradado del fondo y sombras | principio de `src/index.css` |
| Cuadrícula 16:9 que se enciende | `src/components/Backdrop.jsx` |
| Tira curva de miniaturas de la portada | `src/components/ArcStrip.jsx` |
| Carpeta de un creador (se abre al pasar el ratón) | `src/components/Folder.jsx` |
| Miniaturas | `public/miniaturas` |
| Imagen que sale al compartir un enlace (1200×630) | `public/og` |
| Dominio | `SITE_URL` en `src/data/seo.js` |

## Añadir miniaturas

Cada miniatura son cuatro archivos en `public/miniaturas`, sacados de la original de 1920×1080:

- `valorant-53-400.webp`, calidad 72
- `valorant-53-640.webp`, calidad 76
- `valorant-53-960.webp`, calidad 76
- `valorant-53-1600.avif`, calidad 58 (la que se ve al ampliar)

Después se sube el número de ese juego en `galleries`, dentro de `src/data/data.js`. Los números más bajos salen primero, así que las mejores van delante.

## Añadir vídeos a un creador

En `creators`, dentro de `src/data/data.js`, cada vídeo lleva el código del enlace de YouTube (`videoId`), el título y las visitas. Las visitas se actualizan solas; las que se escriben ahí son por si YouTube no responde.

- Si la miniatura está en el portfolio, `img` es su nombre (`/miniaturas/valorant-07`) y hace falta también el tamaño `-1600.webp`.
- Sin `img`, la web enseña la miniatura que tiene YouTube.
- Las tres primeras son las que asoman por la carpeta, y con un número impar de vídeos la primera sale a todo el ancho.

Un creador nuevo necesita además su canal en `clients`, un logo en `public/canales` y su imagen para compartir en `public/og`.

## Llamadas de 15 minutos

El formulario envía la petición por email con los días y el momento que marca el cliente. Para que reserven hora directamente, basta con poner el enlace del calendario (por ejemplo, de Cal.com) en `callUrl`, dentro de `src/data/data.js`.

## Visualizaciones y suscriptores

`api/youtube-stats.js` pide las cifras a YouTube y las guarda 6 horas. Necesita la clave `YOUTUBE_API_KEY` en Vercel (Settings → Environment Variables). Si falla, la web enseña las cifras guardadas en `data.js`.

## Probar en local

```
npm install
npm run dev
```

`npm run build` genera las páginas en `dist`, además de `sitemap.xml`, `robots.txt` y la página 404.
