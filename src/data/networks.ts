// Cada icono por su ruta: importarlos de '@tabler/icons-vue' hace que Vite procese los más de 7000
import IconBook from '@tabler/icons-vue/icons/IconBook'
import IconBrandGmail from '@tabler/icons-vue/icons/IconBrandGmail'
import IconBrandInstagram from '@tabler/icons-vue/icons/IconBrandInstagram'
import IconBrandLinkedinFilled from '@tabler/icons-vue/icons/IconBrandLinkedinFilled'
import IconBrandReddit from '@tabler/icons-vue/icons/IconBrandReddit'
import IconBrandTiktokFilled from '@tabler/icons-vue/icons/IconBrandTiktokFilled'
import IconBrandTwitterFilled from '@tabler/icons-vue/icons/IconBrandTwitterFilled'
import IconBrandYoutubeFilled from '@tabler/icons-vue/icons/IconBrandYoutubeFilled'
import IconCoffee from '@tabler/icons-vue/icons/IconCoffee'
import IconFileCv from '@tabler/icons-vue/icons/IconFileCv'
import type { Icon } from '@tabler/icons-vue'
import { AtSign, Lock, Share2, UserRound, type LucideIcon } from '@lucide/vue'
import type { Language } from '@/stores/language'
import { CONTACT } from '@/utils/constants'

export type Network = {
  id: string
  nombre: string
  usuario: string
  href: string
  logo: Icon
  marca: string
}

export type NetworkSection = {
  id: string
  titulo: Record<Language, string>
  /** Icono de la sección en el menú */
  icono: LucideIcon
  redes: Network[]
}

const enlace = (id: string) => CONTACT.find((c) => c.id === id)?.to ?? ''

export const NETWORK_SECTIONS: NetworkSection[] = [
  {
    id: 'redes',
    icono: Share2,
    titulo: { es: 'Redes sociales', en: 'Social media', ca: 'Xarxes socials' },
    redes: [
      {
        id: 'instagram',
        nombre: 'Instagram',
        usuario: '@_mi_zume_',
        href: enlace('instagram'),
        logo: IconBrandInstagram,
        marca: '#c13584',
      },
      {
        id: 'twitter',
        nombre: 'Twitter',
        usuario: '@Mizume230193',
        href: enlace('twitter'),
        logo: IconBrandTwitterFilled,
        marca: '#0c70b0',
      },
      {
        id: 'reddit',
        nombre: 'Reddit',
        usuario: 'mi_zume',
        href: enlace('reddit'),
        logo: IconBrandReddit,
        marca: '#c23c00',
      },
      {
        id: 'tiktok',
        nombre: 'TikTok',
        usuario: '@mi_zume_',
        href: enlace('tiktok'),
        logo: IconBrandTiktokFilled,
        marca: '#010101',
      },
      {
        id: 'youtube',
        nombre: 'YouTube',
        usuario: '@mizumeblog',
        href: enlace('youtube'),
        logo: IconBrandYoutubeFilled,
        marca: '#cc0000',
      },
      {
        id: 'linkedin',
        nombre: 'LinkedIn',
        usuario: 'Gabriel Nivicela',
        href: enlace('linkedin'),
        logo: IconBrandLinkedinFilled,
        marca: '#0a66c2',
      },
    ],
  },
  {
    id: 'cuentas',
    icono: UserRound,
    titulo: { es: 'Cuentas personales', en: 'Personal accounts', ca: 'Comptes personals' },
    redes: [
      {
        id: 'goodreads',
        nombre: 'Goodreads',
        usuario: 'mizume',
        href: enlace('goodreads'),
        logo: IconBook,
        marca: '#75420e',
      },
      {
        id: 'ko-fi',
        nombre: 'Ko-fi',
        usuario: 'mi_zume',
        href: enlace('ko-fi'),
        logo: IconCoffee,
        marca: '#b83a37',
      },
    ],
  },
  {
    id: 'privadas',
    icono: Lock,
    titulo: { es: 'Cuentas privadas', en: 'Private accounts', ca: 'Comptes privats' },
    redes: [
      {
        id: 'instagram-privado',
        nombre: 'Instagram',
        usuario: '@mng_zume',
        href: 'https://www.instagram.com/mng_zume/',
        logo: IconBrandInstagram,
        marca: '#c13584',
      },
    ],
  },
  {
    id: 'contacto',
    icono: AtSign,
    titulo: { es: 'Contacto', en: 'Contact', ca: 'Contacte' },
    redes: [
      {
        id: 'mail',
        nombre: 'Gmail',
        usuario: enlace('mail').replace('mailto:', ''),
        href: enlace('mail'),
        logo: IconBrandGmail,
        marca: '#c5221f',
      },
      {
        id: 'cv',
        nombre: 'CV',
        usuario: 'PDF',
        href: enlace('cv'),
        logo: IconFileCv,
        marca: '#1f6f54',
      },
    ],
  },
]
