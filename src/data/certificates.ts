import type { Texts } from './timeline'

export type Certificate = {
  id: string
  name: Texts
  date: Texts
  issuer: string
  logo: string
  file: string
}

const OPENWEBINARS = { issuer: 'OpenWebinars', logo: '/IMG/Openwebinars.png' }

export const CERTIFICATES: Certificate[] = [
  {
    id: 'css',
    name: { es: 'Maquetación web con CSS', en: 'Web layout with CSS', ca: 'Maquetació web amb CSS' },
    date: { es: 'Mayo 2023', en: 'May 2023', ca: 'Maig 2023' },
    file: '/IMG/Cert/certificado_curso_de_maquetación_web_con_css.pdf',
    ...OPENWEBINARS,
  },
  {
    id: 'java',
    name: {
      es: 'Java desde 0: Introducción',
      en: 'Java from scratch: Introduction',
      ca: 'Java des de 0: Introducció',
    },
    date: { es: 'Diciembre 2025', en: 'December 2025', ca: 'Desembre 2025' },
    file: '/IMG/Cert/certificado_java_desde_0__introducción.pdf',
    ...OPENWEBINARS,
  },
  {
    id: 'javascript',
    name: {
      es: 'Fundamentos de JavaScript',
      en: 'JavaScript fundamentals',
      ca: 'Fonaments de JavaScript',
    },
    date: { es: 'Diciembre 2025', en: 'December 2025', ca: 'Desembre 2025' },
    file: '/IMG/Cert/certificado_fundamentos_de_javascript.pdf',
    ...OPENWEBINARS,
  },
  {
    id: 'git',
    name: { es: 'Curso de Git', en: 'Git course', ca: 'Curs de Git' },
    date: { es: 'Enero 2026', en: 'January 2026', ca: 'Gener 2026' },
    file: '/IMG/Cert/certificado_curso_de_git.pdf',
    ...OPENWEBINARS,
  },
  {
    id: 'react',
    name: { es: 'Fundamentos de React', en: 'React fundamentals', ca: 'Fonaments de React' },
    date: { es: 'Enero 2026', en: 'January 2026', ca: 'Gener 2026' },
    file: '/IMG/Cert/certificado_fundamentos_de_react.pdf',
    ...OPENWEBINARS,
  },
  {
    id: 'dom',
    name: {
      es: 'Manipulación del DOM desde JavaScript',
      en: 'DOM manipulation with JavaScript',
      ca: 'Manipulació del DOM des de JavaScript',
    },
    date: { es: 'Febrero 2026', en: 'February 2026', ca: 'Febrer 2026' },
    file: '/IMG/Cert/certificado_curso_de_manipulación_del_dom_desde_javascript.pdf',
    ...OPENWEBINARS,
  },
]
