import { createPinia } from 'pinia'
import { useAuthStore } from './auth'
import { useInscripcionesStore } from './inscripciones'

const pinia = createPinia()

export { pinia, useAuthStore, useInscripcionesStore }