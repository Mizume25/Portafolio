import { maps, type TimelineItem } from './timeline'

export const EXPERIENCE: TimelineItem[] = [
  {
    id: 'rubio-i-ors',
    year: '2021/22',
    place: 'Escola Rubió i Ors',
    role: { es: 'Becario', en: 'Intern', ca: 'Becari' },
    period: { es: '2021/22', en: '2021/22', ca: '2021/22' },
    type: {
      es: 'Prácticas no remuneradas',
      en: 'Unpaid internship',
      ca: 'Pràctiques no remunerades',
    },
    locations: [{ name: 'Reus, Tarragona', maps: maps("Escola Rubió i Ors, Plaça de l'Abat Oliba, Reus") }],
    desc: {
      es: 'Pequeñas gestiones de ofimática, web y Moodle. Aquí desarrollé mi comunicación: aprendí a desenvolverme y a expresarme mejor con mi responsable y en mi lugar de trabajo.',
      en: 'Small office software, web and Moodle tasks. This is where I developed my communication: I learned to find my feet and express myself better with my supervisor and in the workplace.',
      ca: "Petites gestions d'ofimàtica, web i Moodle. Aquí vaig desenvolupar la meva comunicació: vaig aprendre a desenvolupar-me i a expressar-me millor amb el meu responsable i al lloc de treball.",
    },
    skills: [{ es: 'Comunicativo', en: 'Communicative', ca: 'Comunicatiu' }],
  },
  {
    id: 'rally',
    year: '2023-25',
    place: 'Restaurante Rally',
    role: { es: 'Ayudante de cocina', en: 'Kitchen assistant', ca: 'Ajudant de cuina' },
    period: {
      es: 'Julio - Septiembre 2023/24 y 2024/25',
      en: 'July - September 2023/24 and 2024/25',
      ca: 'Juliol - Setembre 2023/24 i 2024/25',
    },
    type: { es: '2 temporadas', en: '2 seasons', ca: '2 temporades' },
    locations: [{ name: 'Miami Platja, Tarragona', maps: maps('Restaurante Pizzeria Rally, Miami Platja, Tarragona') }],
    desc: {
      es: 'Cocina, pizzería, postres y lavado de platos. Aquí desarrollé proactividad y versatilidad: las semanas de 48 horas exigían mantener el máximo rendimiento durante largas jornadas y ser autónomo en cada puesto para apoyar al equipo de cocina.',
      en: 'Kitchen, pizza, desserts and dishwashing. This is where I developed proactivity and versatility: 48-hour weeks meant keeping up peak performance through long shifts and working autonomously at every station to support the kitchen team.',
      ca: "Cuina, pizzeria, postres i rentat de plats. Aquí vaig desenvolupar proactivitat i versatilitat: les setmanes de 48 hores exigien mantenir el màxim rendiment durant llargues jornades i ser autònom a cada lloc per donar suport a l'equip de cuina.",
    },
    skills: [
      { es: 'Proactivo', en: 'Proactive', ca: 'Proactiu' },
      { es: 'Versátil', en: 'Versatile', ca: 'Versàtil' },
    ],
  },
  {
    id: 'spar',
    year: '2025/26',
    place: 'Spar',
    role: { es: 'Cajero y reponedor', en: 'Cashier and stocker', ca: 'Caixer i reposador' },
    period: {
      es: 'Mayo - Septiembre 2025/26',
      en: 'May - September 2025/26',
      ca: 'Maig - Setembre 2025/26',
    },
    locations: [{ name: "L'Hospitalet de l'Infant, Tarragona", maps: maps("Supermercado Spar, L'Hospitalet de l'Infant, Tarragona") }],
    desc: {
      es: 'Aquí perfeccioné mis tres fuerzas: me adapté a un nuevo entorno, fui más proactivo al trabajar de cara al público y aprendí una nueva forma de cooperar con mis compañeros.',
      en: 'This is where I sharpened my three strengths: I adapted to a new environment, became more proactive in a customer-facing role and learned a new way of cooperating with my colleagues.',
      ca: 'Aquí vaig perfeccionar les meves tres forces: em vaig adaptar a un nou entorn, vaig ser més proactiu treballant de cara al públic i vaig aprendre una nova manera de cooperar amb els meus companys.',
    },
    skills: [
      { es: 'Adaptable', en: 'Adaptable', ca: 'Adaptable' },
      { es: 'Proactivo', en: 'Proactive', ca: 'Proactiu' },
      { es: 'Cooperativo', en: 'Cooperative', ca: 'Cooperatiu' },
    ],
  },
  {
    id: 'studiogenesis',
    year: '2026',
    place: 'Studiogenesis',
    role: {
      es: 'Desarrollador web en prácticas',
      en: 'Web developer intern',
      ca: 'Desenvolupador web en pràctiques',
    },
    period: { es: '2026 - Actualidad', en: '2026 - Present', ca: '2026 - Actualitat' },
    type: {
      es: 'Prácticas intensivas remuneradas',
      en: 'Paid intensive internship',
      ca: 'Pràctiques intensives remunerades',
    },
    locations: [{ name: 'Plaça Prim, Reus', maps: maps('Studiogenesis, Plaça Prim, Reus') }],
    desc: {
      es: 'Mi primer trabajo relacionado con lo que estudio. Aquí he empezado a ser resolutivo y creativo: he tenido que ingeniármelas para desenvolverme en las pruebas técnicas y en el día a día del trabajo. He resuelto problemas de accesibilidad en webs municipales y he publicado cambios en producción.',
      en: 'My first job related to what I study. This is where I have started to become resourceful and creative: I have had to find my own way through technical tests and day-to-day work. I have fixed accessibility issues on municipal websites and released changes to production.',
      ca: "La meva primera feina relacionada amb el que estudio. Aquí he començat a ser resolutiu i creatiu: he hagut d'enginyar-me-les per desenvolupar-me en les proves tècniques i en el dia a dia de la feina. He resolt problemes d'accessibilitat en webs municipals i he publicat canvis a producció.",
    },
    skills: [
      { es: 'Resolutivo', en: 'Resourceful', ca: 'Resolutiu' },
      { es: 'Creativo', en: 'Creative', ca: 'Creatiu' },
    ],
  },
]
