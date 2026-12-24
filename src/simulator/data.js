// Szerokości miniatur zmierzone na YouTube 24.12.2026 (ekrany 1920 i 1366 px, telefon 390 px)
export const SIZES = [
  { key: 'homeLarge', width: 528 },
  { key: 'home', width: 344 },
  { key: 'search', width: 311 },
  { key: 'related', width: 230 },
  { key: 'mobile', width: 175 },
];

// Wymagania YouTube (support.google.com/youtube/answer/72431)
export const LIMITS = { minWidth: 640, mobileBytes: 2 * 1024 ** 2, bytes: 50 * 1024 ** 2 };

// Prawdziwe filmy z miniaturami ThumbPro+: [miniatura, kanał, tytuł, wyświetlenia (stan z 24.12.2026)]
export const NEIGHBOURS = {
  valorant: [
    ['valorant-04', 'black', '¡Adivina al CHAMBER PRO o RADIANT con HORCUS!', 195000],
    ['valorant-09', 'black', 'CALM AIM: LA TECNICA DE DISPARAR DE LOS PROS', 172000],
    ['valorant-02', 'black', '¡He organizado SQUID GAME en VALORANT!', 29000],
    ['valorant-13', 'black', '¿RADIANTE o PRO PLAYER? | ADIVINA Con MIXWELL y BORJACS', 138000],
    ['valorant-25', 'starwraith', 'Cazando chetos con el MODO REPLAY #1', 51000],
    ['valorant-11', 'black', '¡ADIVINA EL RANGO en COREA con MIXWELL y DANIKONGI!', 124000],
    ['valorant-20', 'black', '¡LAS MEJORES ULTIMATES DE LA HISTORIA DE VALORANT!', 87000],
    ['valorant-47', 'starwraith', 'DE HIERRO A RADIANTE EN 1 GAME', 19000],
    ['valorant-21', 'black', 'LAS JUGADAS MÁS CREATIVAS DE VALORANT', 81000],
    ['valorant-24', 'black', 'ASÍ ES una PARTIDA de HIERROS en 2026', 61000],
    ['valorant-43', 'starwraith', 'Me encontré al peor hacker de todo Valorant. | ft.Nixerino | Cypher Heaven', 21000],
    ['valorant-27', 'black', '¡ASI JUEGA LA VIPER TOP 1 DEL MUNDO!', 55000],
    ['valorant-10', 'black', 'EL CHEATER QUE VALORANT NO PUEDE BANEAR', 53000],
    ['valorant-36', 'starwraith', 'Por esto me estoy enamorando de la PHANTOM | Sova Icebox', 18000],
  ],
  'overwatch-2': [
    ['overwatch-2-06', 'toniki', 'SUBE DE RANGO EN OVERWATCH 2 en 2026 (INFALIBLE)', 188000],
    ['overwatch-2-02', 'toniki', 'MARVEL RIVALS LE DA UNA GRAN LECCIÓN A OVERWATCH 2 por ESTO', 109000],
    ['overwatch-2-04', 'toniki', 'ASÍ DETECTÉ A UNA ANA CHEATER QUE LLEGÓ A CHAMPION', 99000],
    ['overwatch-2-12', 'toniki', 'TODO HA CAMBIADO! TIERLIST SEASON 20 de OVERWATCH 2', 94000],
    ['overwatch-2-03', 'toniki', 'HACKER O AIM ASSIST DE CONSOLA? | Analizando TRAMPOSOS en OVERWATCH 2', 69000],
    ['overwatch-2-26', 'toniki', 'MI OPINIÓN SINCERA SOBRE "KINGMAKER" en OVERWATCH 2', 32000],
    ['overwatch-2-13', 'toniki', 'PILLÉ A UN CHEATER BOOSTEANDO a sus SUPPORTS en Overwatch…', 66000],
    ['overwatch-2-25', 'toniki', 'ASHE HA VUELTO A OVERWATCH', 52000],
    ['overwatch-2-16', 'toniki', 'TODO EL MUNDO ESTÁ BANEANDO ESTOS HÉROES EN OVERWATCH 2 ¿POR QUÉ?', 48000],
    ['overwatch-2-30', 'toniki', 'NOS HEMOS EQUIVOCADO CON ROADHOG?', 40000],
    ['overwatch-2-37', 'toniki', 'LUCIO HA RECUPERADO SU TRONO (se lo ha quitado a Juno)', 34000],
    ['overwatch-2-23', 'toniki', 'VENDETTA HA RECIBIDO SU PRIMER BUFF INNECESARIO', 33000],
    ['overwatch-2-10', 'toniki', 'CON ESTE BUFF ANA ELIMINA DE 3 DISPAROS', 29000],
    ['overwatch-2-29', 'toniki', 'OVERWATCH MOBILE ES UNA REALIDAD!!', 30000],
  ],
  'marvel-rivals': [
    ['marvel-rivals-01', 'rivals', 'MI PRIMERA VEZ CON DEADPOOL: QUE ROL ES MEJOR?', 99000],
    ['marvel-rivals-03', 'rivals', 'EL FIN DE LA TRILOGÍA de KINGSMAN: LOS CECE FILES', 94000],
    ['marvel-rivals-15', 'rivals', 'ASÍ CONSIGO LLEGAR A CELESTIAL en MARVEL RIVALS!!', 90000],
    ['marvel-rivals-07', 'rivals', 'APRENDÍ A JUGAR VENOM Y… SUBO A CELESTIAL?', 63000],
    ['marvel-rivals-06', 'rivals', 'AHORA SÍ MOON KNIGHT', 29000],
    ['marvel-rivals-09', 'rivals', 'MI PRIMERA VEZ CON GAMBIT: ES INCREIBLE (Marvel Rivals)', 63000],
    ['marvel-rivals-04', 'rivals', 'ASÍ JUEGA EL TOP 1 BLACK PANTHER (99,99% IMPOSIBLE)', 55000],
    ['marvel-rivals-18', 'rivals', '5 PASOS PARA SUBIR A CELESTIAL en MARVEL RIVALS (Cualquiera puede)', 44000],
    ['marvel-rivals-21', 'rivals', 'LOS NERFEADOS DOMINAN!! TIERLIST SEASON 6 de Marvel Rivals', 42000],
    ['marvel-rivals-13', 'rivals', 'MI PRIMERA VEZ CON ROGUE | EL MEJOR VANGUARDIA de Marvel Rivals?', 41000],
    ['marvel-rivals-31', 'rivals', 'WINTER SOLDIER HA VUELTO?!', 37000],
    ['marvel-rivals-11', 'rivals', 'GRANDES BUFFS A ESTRATEGAS!! Y NERF A SPIDER-MAN 😂 Marvel Rivals', 34000],
    ['marvel-rivals-23', 'rivals', 'NO BANEAR HAWKEYE es un ERROR... | Marvel Rivals', 34000],
    ['marvel-rivals-10', 'rivals', 'MARVEL RIVALS DICE QUE ESTOS 3 HÉROES SON LOS MEJORES…', 30000],
  ],
};

// Kolory jasnego i ciemnego motywu YouTube
export const THEMES = {
  light: { '--u-bg': '#ffffff', '--u-text': '#0f0f0f', '--u-meta': '#606060', '--u-fill': '#f0f0f0' },
  dark: { '--u-bg': '#0f0f0f', '--u-text': '#f1f1f1', '--u-meta': '#aaaaaa', '--u-fill': '#272727' },
};
