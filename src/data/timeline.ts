import type { Language } from '@/stores/language'

export type Texts = Record<Language, string>

export type TimelineItem = {
  id: string
  year: string
  place: string
  role: Texts
  period: Texts
  type?: Texts
  locations: { name: string; maps?: string }[]
  desc: Texts
  skills?: Texts[]
}

export const maps = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
