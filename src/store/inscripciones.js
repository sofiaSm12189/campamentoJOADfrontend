import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useInscripcionesStore = defineStore('inscripciones', () => {
  // Estado
  const inscripciones = ref([])
  const estadisticas = ref({})
  const loading = ref(false)
  const error = ref(null)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

  // Configurar axios
  const api = axios.create({
    baseURL: API_URL,
    headers: {
      'Content-Type': 'application/json'
    }
  })

  // Interceptor para agregar token
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  // Métodos
  const cargarInscripciones = async (params = {}) => {
    loading.value = true
    error.value = null
    try {
      const response = await api.get('/inscripciones', { params })
      inscripciones.value = response.data.data || []
      return response.data
    } catch (err) {
      error.value = err.response?.data?.error || 'Error cargando inscripciones'
      console.error('Error:', error.value)
      // Datos de prueba para desarrollo
      if (import.meta.env.DEV) {
        console.log('Usando datos de prueba para desarrollo')
        inscripciones.value = [
          {
            _id: '1',
            nombre: 'Juan Pérez',
            email: 'juan@ejemplo.com',
            telefono: '8888-8888',
            edad: 20,
            codigoAcceso: '001IDN',
            comites: ['limpieza', 'sonido'],
            fechaInscripcion: new Date().toISOString(),
            estadoPago: 'pendiente',
            iglesia: 'Templo Bautista'
          },
          {
            _id: '2',
            nombre: 'María González',
            email: 'maria@ejemplo.com',
            telefono: '7777-7777',
            edad: 22,
            codigoAcceso: '002IDN',
            comites: ['cocina'],
            fechaInscripcion: new Date().toISOString(),
            estadoPago: 'verificado',
            iglesia: 'Templo Bautista'
          }
        ]
      }
      throw err
    } finally {
      loading.value = false
    }
  }

  const cargarEstadisticas = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await api.get('/inscripciones/estadisticas')
      estadisticas.value = response.data.data || {}
      return response.data
    } catch (err) {
      error.value = err.response?.data?.error || 'Error cargando estadísticas'
      console.error('Error:', error.value)
      // Datos de prueba para desarrollo
      if (import.meta.env.DEV) {
        console.log('Usando estadísticas de prueba para desarrollo')
        estadisticas.value = {
          total: 2,
          verificados: 1,
          pendientes: 1,
          rechazados: 0,
          capacidadRestante: 98,
          porcentajeVerificados: 50,
          porcentajePendientes: 50,
          cambioTotal: 2
        }
      }
      throw err
    } finally {
      loading.value = false
    }
  }

  const enviarInscripcion = async (formData) => {
    loading.value = true
    error.value = null
    try {
      const response = await api.post('/inscripciones', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      
      // Si estamos en desarrollo, agregar a la lista local
      if (import.meta.env.DEV && response.data.data) {
        inscripciones.value.unshift(response.data.data)
        estadisticas.value.total = (estadisticas.value.total || 0) + 1
        estadisticas.value.pendientes = (estadisticas.value.pendientes || 0) + 1
        estadisticas.value.capacidadRestante = Math.max(0, (estadisticas.value.capacidadRestante || 100) - 1)
      }
      
      return response.data
    } catch (err) {
      error.value = err.response?.data?.error || 'Error enviando inscripción'
      console.error('Error:', error.value)
      
      // Simular éxito en desarrollo
      if (import.meta.env.DEV) {
        return {
          success: true,
          message: 'Inscripción simulada (modo desarrollo)',
          data: {
            _id: 'sim-' + Date.now(),
            nombre: formData.get('nombre'),
            email: formData.get('email'),
            codigoAcceso: Math.floor(Math.random() * 101).toString().padStart(3, '0') + 'IDN',
            fechaInscripcion: new Date().toISOString(),
            estadoPago: 'pendiente'
          }
        }
      }
      throw err
    } finally {
      loading.value = false
    }
  }

  const actualizarEstadoPago = async (id, estadoPago) => {
    loading.value = true
    error.value = null
    try {
      const response = await api.put(`/inscripciones/${id}/estado`, { estadoPago })
      
      // Actualizar localmente
      const index = inscripciones.value.findIndex(i => i._id === id)
      if (index !== -1) {
        inscripciones.value[index].estadoPago = estadoPago
        inscripciones.value[index].fechaVerificacion = new Date().toISOString()
      }
      
      // Actualizar estadísticas
      if (estadisticas.value) {
        if (estadoPago === 'verificado') {
          estadisticas.value.verificados = (estadisticas.value.verificados || 0) + 1
          estadisticas.value.pendientes = Math.max(0, (estadisticas.value.pendientes || 0) - 1)
        } else if (estadoPago === 'rechazado') {
          estadisticas.value.rechazados = (estadisticas.value.rechazados || 0) + 1
          estadisticas.value.pendientes = Math.max(0, (estadisticas.value.pendientes || 0) - 1)
          estadisticas.value.capacidadRestante = (estadisticas.value.capacidadRestante || 0) + 1
        }
      }
      
      return response.data
    } catch (err) {
      error.value = err.response?.data?.error || 'Error actualizando estado'
      console.error('Error:', error.value)
      
      // Simular éxito en desarrollo
      if (import.meta.env.DEV) {
        const index = inscripciones.value.findIndex(i => i._id === id)
        if (index !== -1) {
          inscripciones.value[index].estadoPago = estadoPago
        }
        return { success: true, message: 'Estado actualizado (modo desarrollo)' }
      }
      throw err
    } finally {
      loading.value = false
    }
  }

  // Getters computados
  const inscripcionesFiltradas = computed(() => inscripciones.value)

  return {
    // State
    inscripciones: computed(() => inscripciones.value),
    estadisticas: computed(() => estadisticas.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    
    // Getters
    inscripcionesFiltradas,
    
    // Actions
    cargarInscripciones,
    cargarEstadisticas,
    enviarInscripcion,
    actualizarEstadoPago
  }
})