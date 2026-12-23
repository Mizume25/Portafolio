import { maps, type TimelineItem } from './timeline'

export const EDUCATION: TimelineItem[] = [
  {
    id: 'eso',
    year: '2016-19',
    place: "Institut Berenguer d'Entença",
    role: { es: 'ESO', en: 'Secondary education (ESO)', ca: 'ESO' },
    period: { es: '2016 - 2019', en: '2016 - 2019', ca: '2016 - 2019' },
    locations: [
      {
        name: "L'Hospitalet de l'Infant",
        maps: maps("Institut Berenguer d'Entença, L'Hospitalet de l'Infant"),
      },
    ],
    desc: {
      es: 'Educación Secundaria Obligatoria.',
      en: 'Compulsory secondary education.',
      ca: 'Educació Secundària Obligatòria.',
    },
  },
  {
    id: 'smr',
    year: '2020-22',
    place: 'Institut Baix Camp',
    role: { es: 'Grado Medio - SMR', en: 'Intermediate VET - SMR', ca: 'Grau Mitjà - SMR' },
    period: { es: '2020 - 2022', en: '2020 - 2022', ca: '2020 - 2022' },
    locations: [{ name: 'Reus', maps: maps('Institut Baix Camp, Carrer de Jacint Barrau 1, Reus') }],
    desc: {
      es: 'Sistemas Microinformáticos y Redes.',
      en: 'Microcomputer systems and networks.',
      ca: 'Sistemes Microinformàtics i Xarxes.',
    },
  },
  {
    id: 'ismet-ioc',
    year: '2023-25',
    place: 'ISMET · IOC',
    role: {
      es: 'Quiromasajista e inglés A1',
      en: 'Massage therapy and English A1',
      ca: 'Quiromassatgista i anglès A1',
    },
    period: { es: '2023 - 2025', en: '2023 - 2025', ca: '2023 - 2025' },
    locations: [{ name: 'ISMET', maps: maps('ISMET escuela quiromasaje') }, { name: 'IOC (online)' }],
    desc: {
      es: 'Quiromasaje en ISMET y nivel A1 de inglés en el Institut Obert de Catalunya.',
      en: 'Massage therapy at ISMET and A1-level English at the Institut Obert de Catalunya.',
      ca: "Quiromassatge a ISMET i nivell A1 d'anglès a l'Institut Obert de Catalunya.",
    },
  },
  {
    id: 'daw',
    year: '2025/26',
    place: 'Institut Baix Camp',
    role: { es: 'Grado Superior - DAW', en: 'Higher VET - DAW', ca: 'Grau Superior - DAW' },
    period: { es: '2025/26', en: '2025/26', ca: '2025/26' },
    locations: [{ name: 'Reus', maps: maps('Institut Baix Camp, Carrer de Jacint Barrau 1, Reus') }],
    desc: {
      es: 'Desarrollo de Aplicaciones Web.',
      en: 'Web application development.',
      ca: "Desenvolupament d'Aplicacions Web.",
    },
  },
]
