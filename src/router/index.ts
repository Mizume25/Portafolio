import HomeView from '@/views/HomeView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView }
  ],
  scrollBehavior: (to, _from, savedPosition) => {
    if (savedPosition) return savedPosition
    document.getElementById(to.hash.slice(1))?.scrollIntoView()
    return false
  },
})

export default router
