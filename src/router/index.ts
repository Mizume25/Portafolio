import HomeView from '@/views/HomeView.vue'
import Networks from '@/views/Networks.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/networks', component: Networks }
  ],
  scrollBehavior: (to, from, savedPosition) => {
    if (savedPosition) return { ...savedPosition, behavior: 'instant' }
    if (to.path !== from.path && !to.hash) return { top: 0, behavior: 'instant' }
    document.getElementById(to.hash.slice(1))?.scrollIntoView()
    return false
  },
})

/** Fundido suave entre vistas. Sin soporte en el navegador, el cambio es directo */
router.beforeResolve((to, from) => {
  if (!document.startViewTransition || !from.matched.length || to.path === from.path) return

  return new Promise<void>((seguir) => {
    document.startViewTransition(
      () =>
        new Promise<void>((pintada) => {
          const quitar = router.afterEach(() => {
            quitar()
            // Deja que Vue pinte la vista y que el router coloque el scroll
            setTimeout(pintada)
          })
          seguir()
        }),
    )
  })
})

export default router
