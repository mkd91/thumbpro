import React from 'react';
import { 
  Zap, Code, Layout, Smartphone, Globe, BarChart2, 
  Check, Users, Award, Coffee, Smile,
  Eye, MousePointer, TrendingUp, ExternalLink, 
  EyeIcon,
  ChartColumnIncreasingIcon,
  ClockArrowUpIcon,
  Youtube
} from 'lucide-react';

// --- STATYSTYKI (Hero/Metrics) ---
export const stats = [
  { id: 1, value: "80+", label: "Clientes Satisfechos", icon: <Users size={24} /> },
  { id: 2, value: "150+", label: "Proyectos Completados", icon: <Check size={24} /> },
  { id: 3, value: "5000+", label: "Miniaturas Creadas", icon: <ChartColumnIncreasingIcon size={24} /> },
  { id: 4, value: "7+", label: "Años de Experiencia", icon: <ClockArrowUpIcon size={24} /> },
];

// --- NOWE PORTFOLIO (WSZYSTKIE TWOJE ZDJĘCIA) ---
// Po prostu dodawaj tu kolejne obiekty.
// Kod sam wykryje kategorię (np. "Minecraft") i stworzy dla niej przycisk.
export const allProjects = [
  // Twoje obecne pliki (zaktualizuj kategorie według uznania)
  { id: 1, img: "/projects/valorant (1).webp", category: "Valorant" },
  { id: 2, img: "/projects/valorant (2).webp", category: "Valorant" },
  { id: 3, img: "/projects/valorant (3).webp", category: "Valorant" },
  { id: 4, img: "/projects/valorant (4).webp", category: "Valorant" },
  { id: 5, img: "/projects/valorant (5).webp", category: "Valorant" },
  { id: 6, img: "/projects/valorant (6).webp", category: "Valorant" },
  { id: 7, img: "/projects/valorant (7).webp", category: "Valorant" },
  { id: 8, img: "/projects/valorant (8).webp", category: "Valorant" },
  { id: 9, img: "/projects/valorant (9).webp", category: "Valorant" },
  { id: 10, img: "/projects/valorant (10).webp", category: "Valorant" },
  { id: 11, img: "/projects/valorant (11).webp", category: "Valorant" },
  { id: 12, img: "/projects/valorant (12).webp", category: "Valorant" },
  { id: 13, img: "/projects/valorant (13).webp", category: "Valorant" },
  { id: 14, img: "/projects/valorant (14).webp", category: "Valorant" },
  { id: 15, img: "/projects/valorant (15).webp", category: "Valorant" },
  { id: 16, img: "/projects/valorant (16).webp", category: "Valorant" },
  { id: 17, img: "/projects/valorant (17).webp", category: "Valorant" },
  { id: 18, img: "/projects/valorant (18).webp", category: "Valorant" },
  { id: 19, img: "/projects/valorant (19).webp", category: "Valorant" },
  { id: 20, img: "/projects/valorant (20).webp", category: "Valorant" },
  { id: 21, img: "/projects/valorant (21).webp", category: "Valorant" },
  { id: 22, img: "/projects/valorant (22).webp", category: "Valorant" },
  { id: 23, img: "/projects/valorant (23).webp", category: "Valorant" },
  { id: 24, img: "/projects/valorant (24).webp", category: "Valorant" },
  { id: 25, img: "/projects/valorant (25).webp", category: "Valorant" },
  { id: 26, img: "/projects/valorant (26).webp", category: "Valorant" },
  { id: 27, img: "/projects/valorant (27).webp", category: "Valorant" },
  { id: 28, img: "/projects/valorant (28).webp", category: "Valorant" },
  { id: 29, img: "/projects/valorant (29).webp", category: "Valorant" },
  { id: 30, img: "/projects/valorant (30).webp", category: "Valorant" },
  { id: 31, img: "/projects/valorant (31).webp", category: "Valorant" },
  { id: 32, img: "/projects/valorant (32).webp", category: "Valorant" },
  { id: 33, img: "/projects/valorant (33).webp", category: "Valorant" },
  { id: 34, img: "/projects/valorant (34).webp", category: "Valorant" },
  { id: 35, img: "/projects/valorant (35).webp", category: "Valorant" },
  { id: 36, img: "/projects/valorant (36).webp", category: "Valorant" },
  { id: 37, img: "/projects/valorant (37).webp", category: "Valorant" },
  { id: 38, img: "/projects/valorant (38).webp", category: "Valorant" },
  { id: 39, img: "/projects/valorant (39).webp", category: "Valorant" },
  { id: 40, img: "/projects/valorant (40).webp", category: "Valorant" },
  { id: 41, img: "/projects/valorant (41).webp", category: "Valorant" },
  { id: 42, img: "/projects/valorant (42).webp", category: "Valorant" },
  { id: 43, img: "/projects/valorant (43).webp", category: "Valorant" },
  { id: 44, img: "/projects/valorant (44).webp", category: "Valorant" },
  { id: 45, img: "/projects/valorant (45).webp", category: "Valorant" },
  { id: 46, img: "/projects/valorant (46).webp", category: "Valorant" },
  { id: 47, img: "/projects/valorant (47).webp", category: "Valorant" },
  { id: 48, img: "/projects/valorant (48).webp", category: "Valorant" },
  { id: 49, img: "/projects/valorant (49).webp", category: "Valorant" },
  { id: 50, img: "/projects/valorant (50).webp", category: "Valorant" },

  // --- OVERWATCH 2 (42 sztuki: ID 51-92) ---
  { id: 51, img: "/projects/ow2 (1).webp", category: "Overwatch 2" },
  { id: 52, img: "/projects/ow2 (2).webp", category: "Overwatch 2" },
  { id: 53, img: "/projects/ow2 (3).webp", category: "Overwatch 2" },
  { id: 54, img: "/projects/ow2 (4).webp", category: "Overwatch 2" },
  { id: 55, img: "/projects/ow2 (5).webp", category: "Overwatch 2" },
  { id: 56, img: "/projects/ow2 (6).webp", category: "Overwatch 2" },
  { id: 57, img: "/projects/ow2 (7).webp", category: "Overwatch 2" },
  { id: 58, img: "/projects/ow2 (8).webp", category: "Overwatch 2" },
  { id: 59, img: "/projects/ow2 (9).webp", category: "Overwatch 2" },
  { id: 60, img: "/projects/ow2 (10).webp", category: "Overwatch 2" },
  { id: 61, img: "/projects/ow2 (11).webp", category: "Overwatch 2" },
  { id: 62, img: "/projects/ow2 (12).webp", category: "Overwatch 2" },
  { id: 63, img: "/projects/ow2 (13).webp", category: "Overwatch 2" },
  { id: 64, img: "/projects/ow2 (14).webp", category: "Overwatch 2" },
  { id: 65, img: "/projects/ow2 (15).webp", category: "Overwatch 2" },
  { id: 66, img: "/projects/ow2 (16).webp", category: "Overwatch 2" },
  { id: 67, img: "/projects/ow2 (17).webp", category: "Overwatch 2" },
  { id: 68, img: "/projects/ow2 (18).webp", category: "Overwatch 2" },
  { id: 69, img: "/projects/ow2 (19).webp", category: "Overwatch 2" },
  { id: 70, img: "/projects/ow2 (20).webp", category: "Overwatch 2" },
  { id: 71, img: "/projects/ow2 (21).webp", category: "Overwatch 2" },
  { id: 72, img: "/projects/ow2 (22).webp", category: "Overwatch 2" },
  { id: 73, img: "/projects/ow2 (23).webp", category: "Overwatch 2" },
  { id: 74, img: "/projects/ow2 (24).webp", category: "Overwatch 2" },
  { id: 75, img: "/projects/ow2 (25).webp", category: "Overwatch 2" },
  { id: 76, img: "/projects/ow2 (26).webp", category: "Overwatch 2" },
  { id: 77, img: "/projects/ow2 (27).webp", category: "Overwatch 2" },
  { id: 78, img: "/projects/ow2 (28).webp", category: "Overwatch 2" },
  { id: 79, img: "/projects/ow2 (29).webp", category: "Overwatch 2" },
  { id: 80, img: "/projects/ow2 (30).webp", category: "Overwatch 2" },
  { id: 81, img: "/projects/ow2 (31).webp", category: "Overwatch 2" },
  { id: 82, img: "/projects/ow2 (32).webp", category: "Overwatch 2" },
  { id: 83, img: "/projects/ow2 (33).webp", category: "Overwatch 2" },
  { id: 84, img: "/projects/ow2 (34).webp", category: "Overwatch 2" },
  { id: 85, img: "/projects/ow2 (35).webp", category: "Overwatch 2" },
  { id: 86, img: "/projects/ow2 (36).webp", category: "Overwatch 2" },
  { id: 87, img: "/projects/ow2 (37).webp", category: "Overwatch 2" },
  { id: 88, img: "/projects/ow2 (38).webp", category: "Overwatch 2" },
  { id: 89, img: "/projects/ow2 (39).webp", category: "Overwatch 2" },
  { id: 90, img: "/projects/ow2 (40).webp", category: "Overwatch 2" },
  { id: 91, img: "/projects/ow2 (41).webp", category: "Overwatch 2" },
  { id: 92, img: "/projects/ow2 (42).webp", category: "Overwatch 2" },

  // --- MARVEL RIVALS (29 sztuk: ID 93-121) ---
  { id: 93, img: "/projects/mvr (1).webp", category: "Marvel Rivals" },
  { id: 94, img: "/projects/mvr (2).webp", category: "Marvel Rivals" },
  { id: 95, img: "/projects/mvr (3).webp", category: "Marvel Rivals" },
  { id: 96, img: "/projects/mvr (4).webp", category: "Marvel Rivals" },
  { id: 97, img: "/projects/mvr (5).webp", category: "Marvel Rivals" },
  { id: 98, img: "/projects/mvr (6).webp", category: "Marvel Rivals" },
  { id: 99, img: "/projects/mvr (7).webp", category: "Marvel Rivals" },
  { id: 100, img: "/projects/mvr (8).webp", category: "Marvel Rivals" },
  { id: 101, img: "/projects/mvr (9).webp", category: "Marvel Rivals" },
  { id: 102, img: "/projects/mvr (10).webp", category: "Marvel Rivals" },
  { id: 103, img: "/projects/mvr (11).webp", category: "Marvel Rivals" },
  { id: 104, img: "/projects/mvr (12).webp", category: "Marvel Rivals" },
  { id: 105, img: "/projects/mvr (13).webp", category: "Marvel Rivals" },
  { id: 106, img: "/projects/mvr (14).webp", category: "Marvel Rivals" },
  { id: 107, img: "/projects/mvr (15).webp", category: "Marvel Rivals" },
  { id: 108, img: "/projects/mvr (16).webp", category: "Marvel Rivals" },
  { id: 109, img: "/projects/mvr (17).webp", category: "Marvel Rivals" },
  { id: 110, img: "/projects/mvr (18).webp", category: "Marvel Rivals" },
  { id: 111, img: "/projects/mvr (19).webp", category: "Marvel Rivals" },
  { id: 112, img: "/projects/mvr (20).webp", category: "Marvel Rivals" },
  { id: 113, img: "/projects/mvr (21).webp", category: "Marvel Rivals" },
  { id: 114, img: "/projects/mvr (22).webp", category: "Marvel Rivals" },
  { id: 115, img: "/projects/mvr (23).webp", category: "Marvel Rivals" },
  { id: 116, img: "/projects/mvr (24).webp", category: "Marvel Rivals" },
  { id: 117, img: "/projects/mvr (25).webp", category: "Marvel Rivals" },
  { id: 118, img: "/projects/mvr (26).webp", category: "Marvel Rivals" },
  { id: 119, img: "/projects/mvr (27).webp", category: "Marvel Rivals" },
  { id: 120, img: "/projects/mvr (28).webp", category: "Marvel Rivals" },
  { id: 121, img: "/projects/mvr (29).webp", category: "Marvel Rivals" },

  // --- CS2 (8 sztuk: ID 122-129) ---
  { id: 122, img: "/projects/csgo (1).webp", category: "CS2" },
  { id: 123, img: "/projects/csgo (2).webp", category: "CS2" },
  { id: 124, img: "/projects/csgo (3).webp", category: "CS2" },
  { id: 125, img: "/projects/csgo (4).webp", category: "CS2" },
  { id: 126, img: "/projects/csgo (5).webp", category: "CS2" },
  { id: 127, img: "/projects/csgo (6).webp", category: "CS2" },
  { id: 128, img: "/projects/csgo (7).webp", category: "CS2" },
  { id: 129, img: "/projects/csgo (8).webp", category: "CS2" },

  // --- VLOG (14 sztuk: ID 130-143) ---
  { id: 130, img: "/projects/vlog (1).webp", category: "Vlog" },
  { id: 131, img: "/projects/vlog (2).webp", category: "Vlog" },
  { id: 132, img: "/projects/vlog (3).webp", category: "Vlog" },
  { id: 133, img: "/projects/vlog (4).webp", category: "Vlog" },
  { id: 134, img: "/projects/vlog (5).webp", category: "Vlog" },
  { id: 135, img: "/projects/vlog (6).webp", category: "Vlog" },
  { id: 136, img: "/projects/vlog (7).webp", category: "Vlog" },
  { id: 137, img: "/projects/vlog (8).webp", category: "Vlog" },
  { id: 138, img: "/projects/vlog (9).webp", category: "Vlog" },
  { id: 139, img: "/projects/vlog (10).webp", category: "Vlog" },
  { id: 140, img: "/projects/vlog (11).webp", category: "Vlog" },
  { id: 141, img: "/projects/vlog (12).webp", category: "Vlog" },
  { id: 142, img: "/projects/vlog (13).webp", category: "Vlog" },
  { id: 143, img: "/projects/vlog (14).webp", category: "Vlog" },
  
  // PRZYKŁAD: Jak dodać nowe zdjęcie? Odkomentuj i uzupełnij:
  // { id: 9, img: "/projects/nowe-zdjecie.webp", category: "Roblox" },
];

// --- CASE STUDIES (BEZ ZMIAN) ---
export const successCases = [
  {
    id: 1,
        title: "No conocía ESTE JUEGO y… ES MEJOR QUE OVERWATCH?",
    game: "Overwatch 2",
    img: "/projects/casos (1).webp",
    link: "https://www.youtube.com/watch?v=v7nEwVLIN6I",
    stats: [
      { label: "Canal", value: "Toniki", icon: <Youtube size={16} /> },
      { label: "Visualizaciones", value: "526K", icon: <Eye size={16} /> },
      { label: "CTR", value: "8.21%", icon: <MousePointer size={16} />, trend: "up" },
      { label: "Impresiones", value: "5.7M", icon: <BarChart2 size={16} /> },

    ]
  },
  {
    id: 2,
        title: " 2 RADIANT vs 5 BRONCES con un JUGADOR VCT INFILTRADO",
    game: "Valorant",
    img: "/projects/casos (3).webp",
    link: "https://www.youtube.com/watch?v=dCkyxe8oR2s",
    stats: [
      { label: "Canal", value: "Black Valorant en Español", icon: <Youtube size={16} /> },
      { label: "Visualizaciones", value: "1.1M", icon: <Eye size={16} /> },
      { label: "CTR", value: "9.3%", icon: <MousePointer size={16} />, trend: "up" },
      { label: "Impresiones", value: "14.1M", icon: <BarChart2 size={16} /> },

    ]
  },
  {
    id: 3,
    title: "TODOS LOS HÉROES de MARVEL RIVALS EXPLICADOS (33 HÉROES)",
    game: "Marvel Rivals",
    img: "/projects/casos (4).webp",
    link: "https://www.youtube.com/watch?v=VupOdkx5P7o",
    stats: [
      { label: "Canal", value: "Toniki Marvel Rivals", icon: <Youtube size={16} /> },
      { label: "Visualizaciones", value: "315K", icon: <Eye size={16} /> },
      { label: "CTR", value: "11.2%", icon: <MousePointer size={16} />, trend: "up" },
      { label: "Impresiones", value: "2.8M", icon: <BarChart2 size={16} /> },
    ]
  }
];

// --- FAQ (BEZ ZMIAN) ---
export const faqs = [
  {
    question: "¿Cuánto tiempo tarda en completarse un pedido?",
    answer: "Las miniaturas se entregan en un plazo de 24-48 horas, según la complejidad de la miniatura.",
  },
  {
    question: "¿Puedo solicitar revisiones?",
    answer: "Sí, todos los packs incluyen revisiones sin coste adicional.",
  },
  {
    question: "¿Qué formatos de archivo recibiré?",
    answer: "Recibirás un JPG de alta calidad optimizado para YouTube. Los archivos PSD podrán adquirirse aparte en algunos casos.",
  },
  {
    question: "¿Cómo funciona la suscripción mensual?",
    answer: "Con la suscripción mensual recibes miniaturas ilimitadas durante todo el mes. Puedes hacer solicitudes según las necesites y las entregaré con prioridad.",
  },
  {
    question: "¿Ofreces diseños personalizados?",
    answer: "¡Por supuesto! Todos mis diseños se adaptan a tu estilo de canal. Solo necesito que me compartas tus ideas y yo me encargaré del resto.",
  },
  {
    question: "¿Qué métodos de pago aceptas?",
    answer: "Se aceptan transferencias bancarias, pagos con PayPal y pagos con tarjeta. Todos los pagos se procesan automáticamente.",
  },
];