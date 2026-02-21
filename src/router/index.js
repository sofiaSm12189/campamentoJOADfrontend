import { createRouter, createWebHistory } from 'vue-router'

// Importar componentes (los crearemos después)
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Events from '../pages/Events.vue'
import Gallery from '../pages/Gallery.vue'
import Campamento from '../pages/Campamento.vue'
import AdminPanel from '../pages/AdminPanel.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/acerca',
    name: 'About',
    component: About
  },
  {
    path: '/eventos',
    name: 'Events',
    component: Events
  },
  {
    path: '/galeria',
    name: 'Gallery',
    component: Gallery
  },
  {
    path: '/campamento',
    name: 'Campamento',
    component: Campamento
  },
  {
    path: '/admin',
    name: 'Admin',
    component: AdminPanel,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    return { top: 0 }
  }
})

// Guard de autenticación
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      next('/')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router