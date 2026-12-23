import { computed, ref, watch } from 'vue'

export const LANGUAGES = ['es', 'en', 'ca'] as const
export type Language = (typeof LANGUAGES)[number]

const STORAGE_KEY = 'lang'

function getInitialLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY)
  return LANGUAGES.includes(saved as Language) ? (saved as Language) : 'es'
}

// Estado global: al estar fuera de la función, todos los componentes comparten la misma instancia
const language = ref<Language>(getInitialLanguage())

watch(
  language,
  (lang) => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  },
  { immediate: true },
)

export function useLanguage() {
  const setLanguage = (lang: Language) => {
    language.value = lang
  }

  /** Devuelve el texto según el idioma actual: t({ es: 'Hola', en: 'Hello', ca: 'Hola' }) */
  const t = (texts: Record<Language, string>) => texts[language.value]

  return {
    language: computed(() => language.value),
    setLanguage,
    t,
  }
}
