import { computed, markRaw, reactive } from 'vue'
import { useRoute } from 'vue-router'
import { NETWORK_SECTIONS } from '@/data/networks'
import { NAV_MAIN, type NavMainItem } from '@/utils/constants'

/** Nav de /networks: sale de sus secciones, así que una sección nueva aparece sola en el menú */
const NAV_NETWORKS = reactive<NavMainItem[]>(
  NETWORK_SECTIONS.map((seccion, i) => ({
    id: seccion.id,
    label: seccion.titulo,
    icon: markRaw(seccion.icono),
    to: `#${seccion.id}`,
    active: i === 0,
  })),
)

/** Items del nav según la vista: los de redes en /networks y los del portafolio en el resto */
export function useNav() {
  const route = useRoute()
  const items = computed(() => (route.path.startsWith('/networks') ? NAV_NETWORKS : NAV_MAIN))

  const change = (id: string) => {
    items.value.forEach((item) => {
      item.active = item.id === id
    })
  }

  return { items, change }
}
