import { siGit, type SimpleIcon } from 'simple-icons'
import type { Language } from '@/stores/language'

type Block = Record<Language, { title: string; text: string[] }>

export type Level = { name: string | Record<Language, string>; level: number; logo: string }

export type LevelGroup = { id: string; title: Record<Language, string>; levels: Level[] }

export const STACK_GROUPS: LevelGroup[] = [
  {
    id: 'languages',
    title: { es: 'Lenguajes', en: 'Languages', ca: 'Llenguatges' },
    levels: [
      { name: 'PHP', level: 90, logo: '/IMG/php_logo.png' },
      { name: 'TypeScript / JavaScript', level: 80, logo: '/IMG/TypeScript-logo.png' },
      { name: 'Java', level: 60, logo: '/IMG/java.png' },
    ],
  },
  {
    id: 'frameworks',
    title: { es: 'Frameworks y librerías', en: 'Frameworks and libraries', ca: 'Frameworks i llibreries' },
    levels: [
      { name: 'Laravel', level: 90, logo: '/IMG/laravel-logo.png' },
      { name: 'React', level: 80, logo: '/IMG/React-logo.png' },
      { name: 'Nuxt', level: 40, logo: '/IMG/nuxt-logo.png' },
      { name: 'Vue', level: 30, logo: '/IMG/vue-logo.png' },
      { name: 'Next.js', level: 10, logo: '/IMG/next-dark.png' },
    ],
  },
  {
    id: 'databases',
    title: { es: 'Bases de datos', en: 'Databases', ca: 'Bases de dades' },
    levels: [
      { name: 'MariaDB / MySQL', level: 80, logo: '/IMG/MariaDB-dark-logo.png' },
      { name: 'PostgreSQL', level: 20, logo: '/IMG/postgresql.png' },
    ],
  },
  {
    id: 'cms',
    title: { es: 'CMS', en: 'CMS', ca: 'CMS' },
    levels: [
      { name: 'Drupal', level: 70, logo: '/IMG/drupal-logo.png' },
      { name: 'WordPress', level: 70, logo: '/IMG/wordpress-logo.png' },
    ],
  },
  {
    id: 'baas',
    title: { es: 'Backend as a Service (BaaS)', en: 'Backend as a Service (BaaS)', ca: 'Backend as a Service (BaaS)' },
    levels: [
      { name: 'Supabase', level: 20, logo: '/IMG/supabase.png' },
    ],
  },
]

export type WorkStack = {
  id: string
  name: string
  techs: { name: string; logo: string }[]
  usage: Record<Language, string>
  strong: Record<Language, string>
  weak: Record<Language, string>
}

export const WORK_STACKS: WorkStack[] = [
  {
    id: 'laravel-react',
    name: 'Laravel + React',
    techs: [
      { name: 'Laravel', logo: '/IMG/laravel-logo.png' },
      { name: 'Inertia.js', logo: '/IMG/inertia.png' },
      { name: 'React', logo: '/IMG/React-logo.png' },
      { name: 'TypeScript', logo: '/IMG/TypeScript-logo.png' },
      { name: 'TailwindCSS', logo: '/IMG/tailwind-css.png' },
    ],
    usage: {
      es: 'En MizumeBlog, mi proyecto personal activo y publicado en producción.',
      en: 'In MizumeBlog, my active personal project, live in production.',
      ca: 'A MizumeBlog, el meu projecte personal actiu i publicat a producció.',
    },
    strong: {
      es: 'El backend: modelado de datos, autenticación e integración de servicios externos.',
      en: 'The backend: data modelling, authentication and integration of external services.',
      ca: "El backend: modelatge de dades, autenticació i integració de serveis externs.",
    },
    weak: {
      es: 'El diseño de interfaces y la animación en el frontend.',
      en: 'Interface design and animation on the frontend.',
      ca: "El disseny d'interfícies i l'animació al frontend.",
    },
  },
  {
    id: 'drupal',
    name: 'Drupal + PHP',
    techs: [
      { name: 'Drupal', logo: '/IMG/drupal-logo.png' },
      { name: 'PHP', logo: '/IMG/php_logo.png' },
      { name: 'Bootstrap', logo: '/IMG/bootstrap.png' },
    ],
    usage: {
      es: 'En mis prácticas en Studiogenesis. Es un stack muy usado en el desarrollo de proyectos municipales.',
      en: 'During my internship at Studiogenesis. It is a stack widely used to develop municipal projects.',
      ca: 'A les meves pràctiques a Studiogenesis. És un stack molt utilitzat en el desenvolupament de projectes municipals.',
    },
    strong: {
      es: 'La accesibilidad: he resuelto problemas en webs municipales para cumplir la legislación española.',
      en: 'Accessibility: I have fixed issues on municipal websites to comply with Spanish law.',
      ca: "L'accessibilitat: he resolt problemes en webs municipals per complir la legislació espanyola.",
    },
    weak: {
      es: 'El recorrido: llevo menos tiempo con Drupal que con Laravel y aún me queda ecosistema por conocer.',
      en: 'Mileage: I have spent less time with Drupal than with Laravel and still have more of its ecosystem to explore.',
      ca: "El recorregut: fa menys temps que treballo amb Drupal que amb Laravel i encara em queda ecosistema per conèixer.",
    },
  },
]

export type Autonomy = 1 | 2 | 3

export type Tool = {
  name: string | Record<Language, string>
  level: Autonomy
  logo?: string
  icon?: SimpleIcon
}

export const TOOL_LEVELS: Tool[] = [
  { name: 'Git', level: 3, icon: siGit },
  {
    name: { es: 'Maquetación web', en: 'Web layout', ca: 'Maquetació web' },
    level: 2,
    logo: '/IMG/maquetacion-web.png',
  },
  { name: 'Inertia.js', level: 2, logo: '/IMG/inertia.png' },
  { name: 'Docker', level: 2, logo: '/IMG/docker.png' },
  { name: 'Herd Lite', level: 1, logo: '/IMG/herd.png' },
  {
    name: { es: 'Agentes de IA', en: 'AI agents', ca: "Agents d'IA" },
    level: 1,
    logo: '/IMG/claudecode.png',
  },
]

export const TECH_BLOCKS = {
    profile: {
    es: {
      title: 'Entre el backend y el frontend',
      text: [
        'Backend a la derecha, frontend a la izquierda. En azul, lo aprendido por mi cuenta; en naranja, lo aplicado en la empresa.',
        'En mis prácticas de FP dual intensiva, mi jefe me dijo: «Está el backend y el frontend, y después la realidad». Aquí está la mía.',
        'Puntos fuertes:',
        'Accesibilidad: resolví problemas en webs municipales para cumplir la legislación española.',
        'Despliegue: he publicado cambios en producción en proyectos personales y laborales.',
        'Modelado de datos: apliqué lo aprendido en proyectos reales para reestructurar mi proyecto personal.',
        'A mejorar: diseño de interfaces y animación.',
      ],
    },
    en: {
      title: 'Between backend and frontend',
      text: [
        'Backend on the right, frontend on the left. Blue is what I learned on my own; orange is what I apply on the job.',
        'During my intensive dual vocational training placement, my boss told me: “There’s the backend and the frontend, and then there’s reality.” Here is mine.',
        'Strengths:',
        'Accessibility: I fixed issues on municipal websites to comply with Spanish law.',
        'Deployment: I have released changes to production in both personal and work projects.',
        'Data modelling: I applied lessons from real projects to restructure my personal project.',
        'To improve: interface design and animation.',
      ],
    },
    ca: {
      title: 'Entre el backend i el frontend',
      text: [
        "Backend a la dreta, frontend a l'esquerra. En blau, el que he après pel meu compte; en taronja, el que aplico a l'empresa.",
        'A les meves pràctiques de FP dual intensiva, el meu cap em va dir: «Hi ha el backend i el frontend, i després la realitat». Aquí teniu la meva.',
        'Punts forts:',
        'Accessibilitat: he resolt problemes en webs municipals per complir la legislació espanyola.',
        'Desplegament: he publicat canvis a producció en projectes personals i laborals.',
        "Modelatge de dades: he aplicat l'après en projectes reals per reestructurar el meu projecte personal.",
        'A millorar: disseny d\'interfícies i animació.',
      ],
    },
  },
  stacks: {
    es: {
      title: 'Las tecnologías que más he practicado',
      text: [
        'El nivel refleja el tiempo que llevo trabajando con cada una, tanto por mi cuenta como en la empresa. Separo lenguajes y frameworks porque no es lo mismo programar en PHP que trabajar con Laravel.',
        'Laravel y PHP son mi base, seguidos de TypeScript y React. MariaDB y MySQL están presentes en casi todo lo que hago.',
      ],
    },
    en: {
      title: 'The technologies I have practised most',
      text: [
        'The level reflects how long I have been working with each one, both on my own and on the job. I keep languages and frameworks apart because programming in PHP is not the same as working with Laravel.',
        'Laravel and PHP are my foundation, followed by TypeScript and React. MariaDB and MySQL are part of almost everything I do.',
      ],
    },
    ca: {
      title: 'Les tecnologies que més he practicat',
      text: [
        "El nivell reflecteix el temps que fa que treballo amb cadascuna, tant pel meu compte com a l'empresa. Separo llenguatges i frameworks perquè no és el mateix programar en PHP que treballar amb Laravel.",
        'Laravel i PHP són la meva base, seguits de TypeScript i React. MariaDB i MySQL són presents en gairebé tot el que faig.',
      ],
    },
  },
  workStacks: {
    es: {
      title: 'Los stacks con los que trabajo',
      text: ['Solo incluyo los que he usado con continuidad, en la empresa o en un proyecto propio. Una prueba técnica no basta para decir que domino un stack.'],
    },
    en: {
      title: 'The stacks I work with',
      text: ['I only include the ones I have used consistently, on the job or in a project of my own. One technical test is not enough to claim I have mastered a stack.'],
    },
    ca: {
      title: 'Els stacks amb què treballo',
      text: ["Només incloc els que he fet servir amb continuïtat, a l'empresa o en un projecte propi. Una prova tècnica no és suficient per dir que domino un stack."],
    },
  },
  tools: {
    es: {
      title: 'Las herramientas que me acompañan',
      text: [
        'Muchas se usan en momentos puntuales, pero hay que entenderlas bien. Por eso aquí no mido el tiempo, sino hasta dónde llego sin ayuda. La maquetación web incluye HTML, CSS, Bootstrap y TailwindCSS.',
        'Básico: la uso siguiendo documentación o una guía.',
        'Autónomo: la uso en un proyecto sin ayuda.',
        'Avanzado: la configuro desde cero y resuelvo los problemas que salgan.',
      ],
    },
    en: {
      title: 'The tools I rely on',
      text: [
        'Many are only used at specific moments, but they need to be well understood. So here I measure not time, but how far I get without help. Web layout covers HTML, CSS, Bootstrap and TailwindCSS.',
        'Basic: I use it following documentation or a guide.',
        'Independent: I use it in a project without help.',
        'Advanced: I set it up from scratch and solve the problems that come up.',
      ],
    },
    ca: {
      title: "Les eines que m'acompanyen",
      text: [
        'Moltes es fan servir en moments puntuals, però cal entendre-les bé. Per això aquí no mesuro el temps, sinó fins on arribo sense ajuda. La maquetació web inclou HTML, CSS, Bootstrap i TailwindCSS.',
        'Bàsic: la faig servir seguint documentació o una guia.',
        'Autònom: la faig servir en un projecte sense ajuda.',
        'Avançat: la configuro des de zero i resolc els problemes que surtin.',
      ],
    },
  },
  services: {
    es: {
      title: 'Mis primeros pasos en cloud',
      text: [
        'En cloud todavía tengo poca experiencia: lo que he configurado es sencillo y está en MizumeBlog, mi proyecto activo.',
        'AWS SES envía los correos, Cloudflare reenvía los que llegan al dominio y Google OAuth permite iniciar sesión.',
        'También he aprendido a usar Google Search Console para indexar mi página web en Google.',
      ],
    },
    en: {
      title: 'My first steps in the cloud',
      text: [
        'I still have little cloud experience: what I have set up is simple and is part of MizumeBlog, my active project.',
        'AWS SES sends the emails, Cloudflare forwards the ones that reach the domain and Google OAuth handles sign-in.',
        'I have also learned to use Google Search Console to get my website indexed on Google.',
      ],
    },
    ca: {
      title: 'Els meus primers passos en cloud',
      text: [
        'En cloud encara tinc poca experiència: el que he configurat és senzill i és a MizumeBlog, el meu projecte actiu.',
        'AWS SES envia els correus, Cloudflare reenvia els que arriben al domini i Google OAuth permet iniciar sessió.',
        'També he après a fer servir Google Search Console per indexar la meva pàgina web a Google.',
      ],
    },
  },
} satisfies Record<string, Block>
