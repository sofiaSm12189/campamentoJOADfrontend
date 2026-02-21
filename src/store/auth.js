import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'
import router from '../router'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('adminToken') || null)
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
  api.interceptors.request.use(
    (config) => {
      if (token.value) {
        config.headers.Authorization = `Bearer ${token.value}`
      }
      return config
    },
    (error) => Promise.reject(error)
  )

  // Verificar si está autenticado
  const isAuthenticated = computed(() => {
    return !!token.value && !!user.value
  })

  // Verificar si es admin
  const isAdmin = computed(() => {
    return user.value?.role === 'admin' || user.value?.role === 'superadmin'
  })

  // Verificar si es superadmin
  const isSuperAdmin = computed(() => {
    return user.value?.role === 'superadmin'
  })

  // Iniciar sesión
  const login = async (username, password) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await api.post('/admin/login', { username, password })
      
      // Guardar token y usuario
      token.value = response.data.token
      user.value = response.data.user
      
      // Guardar en localStorage
      localStorage.setItem('adminToken', token.value)
      localStorage.setItem('adminUser', JSON.stringify(user.value))
      
      // Redirigir al admin
      router.push('/admin')
      
      return response.data
    } catch (err) {
      error.value = err.response?.data?.error || 'Error al iniciar sesión'
      throw err
    } finally {
      loading.value = false
    }
  }

  // Cerrar sesión
  const logout = () => {
    token.value = null
    user.value = null
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminUser')
    router.push('/')
  }

  // Verificar token
  const verifyToken = async () => {
    if (!token.value) return false
    
    try {
      const response = await api.get('/admin/verificar')
      user.value = response.data.user
      return true
    } catch (err) {
      // Token inválido o expirado
      logout()
      return false
    }
  }

  // Cargar usuario desde localStorage
  const loadUserFromStorage = () => {
    const storedUser = localStorage.getItem('adminUser')
    if (storedUser) {
      user.value = JSON.parse(storedUser)
    }
  }

  // Obtener perfil
  const getProfile = async () => {
    try {
      const response = await api.get('/admin/perfil')
      user.value = response.data.data
      localStorage.setItem('adminUser', JSON.stringify(user.value))
      return response.data
    } catch (err) {
      error.value = err.response?.data?.error || 'Error obteniendo perfil'
      throw err
    }
  }

  // Actualizar perfil
  const updateProfile = async (profileData) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await api.put('/admin/perfil', profileData)
      user.value = response.data.data
      localStorage.setItem('adminUser', JSON.stringify(user.value))
      return response.data
    } catch (err) {
      error.value = err.response?.data?.error || 'Error actualizando perfil'
      throw err
    } finally {
      loading.value = false
    }
  }

  // Inicializar
  const initialize = () => {
    loadUserFromStorage()
    if (token.value) {
      verifyToken()
    }
  }

  return {
    // State
    user: computed(() => user.value),
    token: computed(() => token.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    
    // Getters
    isAuthenticated,
    isAdmin,
    isSuperAdmin,
    
    // Actions
    login,
    logout,
    verifyToken,
    getProfile,
    updateProfile,
    initialize
  }
})