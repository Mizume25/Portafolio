import { siGoogle, siMysql, type SimpleIcon } from 'simple-icons'
import type { Language } from '@/stores/language'

type Texts = Record<Language, string>

export type Tag = {
  name: string | Texts
  use?: Texts
  logo?: string
  icon?: SimpleIcon
}

export type Project = {
  id: string
  name: string
  image: string
  repo: string
  isLogo?: boolean
  active: boolean
  desc: Texts
  stack: Tag[]
  services: Tag[]
  tools: Tag[]
  note?: Texts
}

export const PROJECTS: Project[] = [
  {
    id: 'mizumeblog',
    name: 'MizumeBlog',
    image: '/IMG/projects/mizumeblog.webp',
    repo: 'https://github.com/Mizume25/MizumeBlog',
    active: true,
    desc: {
      es: 'Plataforma web full-stack de blog personal con arquitectura desacoplada: Laravel como API REST y React con TypeScript en el frontend. Incluye autenticación robusta, servicios externos y APIs de terceros.',
      en: 'Full-stack personal blog platform with a decoupled architecture: Laravel as a REST API and React with TypeScript on the frontend. It includes robust authentication, external services and third-party APIs.',
      ca: 'Plataforma web full-stack de blog personal amb arquitectura desacoblada: Laravel com a API REST i React amb TypeScript al frontend. Inclou autenticació robusta, serveis externs i APIs de tercers.',
    },
    stack: [
      { name: 'Laravel 11', logo: '/IMG/laravel-logo.png' },
      { name: 'React', logo: '/IMG/React-logo.png' },
      { name: 'TypeScript', logo: '/IMG/TypeScript-logo.png' },
      { name: 'TailwindCSS', logo: '/IMG/tailwind-css.png' },
    ],
    services: [
      {
        name: 'Hostinger',
        use: { es: 'Hosting', en: 'Hosting', ca: 'Hosting' },
        logo: '/IMG/hostinger.png',
      },
      {
        name: 'AWS SES',
        use: { es: 'Envío de correos', en: 'Email delivery', ca: 'Enviament de correus' },
        logo: '/IMG/aws.png',
      },
      {
        name: 'Cloudflare',
        use: { es: 'Reenvío de correo', en: 'Email forwarding', ca: 'Reenviament de correu' },
        logo: '/IMG/cloudflare.png',
      },
      {
        name: 'Google OAuth',
        use: { es: 'Inicio de sesión', en: 'Sign-in', ca: 'Inici de sessió' },
        icon: siGoogle,
      },
    ],
    note: {
      es: 'El dominio usa los nameservers de Cloudflare: lo que se envía a contact@mizumeblog.es se reenvía a mi correo.',
      en: 'The domain uses Cloudflare nameservers: anything sent to contact@mizumeblog.es is forwarded to my inbox.',
      ca: "El domini fa servir els nameservers de Cloudflare: el que s'envia a contact@mizumeblog.es es reenvia al meu correu.",
    },
    tools: [
      { name: 'Docker', logo: '/IMG/docker.png' },
      { name: 'Herd Lite', logo: '/IMG/herd.png' },
      { name: 'API REST', logo: '/IMG/api-rest.png' },
      { name: 'GraphQL', logo: '/IMG/graphql.png' },
      { name: 'Inertia.js', logo: '/IMG/inertia.png' },
      {
        name: { es: 'Agentes de IA', en: 'AI agents', ca: "Agents d'IA" },
        logo: '/IMG/claudecode.png',
      },
    ],
  },
  {
    id: 'sg-store',
    name: 'Sg-Store',
    image: '/IMG/projects/sg-store.webp',
    repo: 'https://github.com/Mizume25/sg-store',
    active: false,
    desc: {
      es: 'Sistema back office creado con Laravel para la prueba técnica solicitada en Studiogenesis.',
      en: 'Back office system built with Laravel for a technical test requested by Studiogenesis.',
      ca: 'Sistema back office creat amb Laravel per a la prova tècnica sol·licitada a Studiogenesis.',
    },
    stack: [
      { name: 'Laravel 11', logo: '/IMG/laravel-logo.png' },
      { name: 'Bootstrap', logo: '/IMG/bootstrap.png' },
      { name: 'MariaDB', logo: '/IMG/MariaDB-dark-logo.png' },
    ],
    services: [],
    tools: [{ name: 'API REST', logo: '/IMG/api-rest.png' }],
  },
  {
    id: 'sg-backoffice',
    name: 'Sg-Backoffice',
    image: '/IMG/projects/sg-backoffice.png',
    repo: 'https://github.com/Mizume25/sg-backoffice',
    active: false,
    desc: {
      es: 'Prueba técnica: back office de productos hecho con Nuxt que consume una API REST. Permite filtrar y ordenar el catálogo, gestionar categorías y exportar a Excel.',
      en: 'Technical test: a product back office built with Nuxt that consumes a REST API. It lets you filter and sort the catalogue, manage categories and export to Excel.',
      ca: 'Prova tècnica: back office de productes fet amb Nuxt que consumeix una API REST. Permet filtrar i ordenar el catàleg, gestionar categories i exportar a Excel.',
    },
    stack: [
      { name: 'Nuxt', logo: '/IMG/nuxt-logo.png' },
      { name: 'TypeScript', logo: '/IMG/TypeScript-logo.png' },
      { name: 'TailwindCSS', logo: '/IMG/tailwind-css.png' },
    ],
    services: [],
    tools: [{ name: 'API REST', logo: '/IMG/api-rest.png' }],
  },
  {
    id: 'blogpersonal',
    name: 'BlogPersonal',
    image: '/IMG/projects/blogpersonal.webp',
    repo: 'https://github.com/Mizume25/BlogPersonal',
    active: false,
    desc: {
      es: 'Primera versión de mi blog personal: HTML, CSS y JavaScript en el frontend, con PHP y MySQL en el backend. Diseño responsive con CSS puro.',
      en: 'First version of my personal blog: HTML, CSS and JavaScript on the frontend, with PHP and MySQL on the backend. Responsive design with plain CSS.',
      ca: 'Primera versió del meu blog personal: HTML, CSS i JavaScript al frontend, amb PHP i MySQL al backend. Disseny responsive amb CSS pur.',
    },
    stack: [
      { name: 'HTML', logo: '/IMG/html-logo.png' },
      { name: 'CSS', logo: '/IMG/css-logo.png' },
      { name: 'JavaScript', logo: '/IMG/js-logo.png' },
      { name: 'PHP', logo: '/IMG/php_logo.png' },
      { name: 'MySQL', icon: siMysql },
    ],
    services: [],
    tools: [],
  },
  {
    id: 'sg-portal',
    name: 'Sg-Portal',
    image: '/IMG/drupal-logo.png',
    repo: 'https://github.com/Mizume25/sg-portal',
    isLogo: true,
    active: false,
    desc: {
      es: 'Portal hecho con Drupal 10, con un tema propio basado en Bootstrap para noticias y productos. Incluye un módulo de newsletter en PHP para gestionar suscriptores y exportarlos a CSV.',
      en: 'Portal built with Drupal 10, with a custom Bootstrap-based theme for news and products. It includes a PHP newsletter module to manage subscribers and export them to CSV.',
      ca: 'Portal fet amb Drupal 10, amb un tema propi basat en Bootstrap per a notícies i productes. Inclou un mòdul de newsletter en PHP per gestionar subscriptors i exportar-los a CSV.',
    },
    stack: [
      { name: 'Drupal 10', logo: '/IMG/drupal-logo.png' },
      { name: 'PHP', logo: '/IMG/php_logo.png' },
      { name: 'Bootstrap 5', logo: '/IMG/bootstrap.png' },
    ],
    services: [],
    tools: [],
  },
]
