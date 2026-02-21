<template>
  <div class="admin-panel">
    <!-- Login si no está autenticado -->
    <div v-if="!isAuthenticated" class="login-container">
      <div class="login-card">
        <div class="login-header">
          <h2><i class="fas fa-lock"></i> Panel de Administración</h2>
          <p>Acceso restringido al personal autorizado</p>
        </div>
        
        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <label for="username"><i class="fas fa-user"></i> Usuario</label>
            <input 
              type="text" 
              id="username" 
              v-model="login.username" 
              required
              placeholder="Ingresa tu usuario"
            >
          </div>
          
          <div class="form-group">
            <label for="password"><i class="fas fa-key"></i> Contraseña</label>
            <input 
              type="password" 
              id="password" 
              v-model="login.password" 
              required
              placeholder="Ingresa tu contraseña"
            >
          </div>
          
          <button type="submit" class="btn btn-primary" :disabled="loginLoading">
            <template v-if="loginLoading">
              <i class="fas fa-spinner fa-spin"></i> Verificando...
            </template>
            <template v-else>
              <i class="fas fa-sign-in-alt"></i> Iniciar Sesión
            </template>
          </button>
          
          <div v-if="loginError" class="error-message">
            <i class="fas fa-exclamation-circle"></i> {{ loginError }}
          </div>
        </form>
      </div>
    </div>

    <!-- Panel principal si está autenticado -->
    <div v-else class="admin-container">
      <!-- Header del Admin -->
      <header class="admin-header">
        <div class="container">
          <div class="header-content">
            <div class="admin-brand">
              <h1><i class="fas fa-cogs"></i> Panel de Control</h1>
              <p>Gestión de Campamento JOAD 2026</p>
            </div>
            
            <div class="admin-actions">
              <button @click="refreshData" class="btn btn-secondary" :disabled="loading">
                <i class="fas fa-sync" :class="{ 'fa-spin': loading }"></i> Actualizar
              </button>
              <button @click="handleLogout" class="btn btn-danger">
                <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Estadísticas -->
      <section class="stats-section">
        <div class="container">
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon total">
                <i class="fas fa-users"></i>
              </div>
              <div class="stat-info">
                <h3>Total Inscritos</h3>
                <p class="stat-number">{{ estadisticas.total || 0 }}</p>
                <p class="stat-change">
                  <span :class="getChangeClass(estadisticas.cambioTotal)">
                    <i :class="getChangeIcon(estadisticas.cambioTotal)"></i>
                    {{ estadisticas.cambioTotal || 0 }} hoy
                  </span>
                </p>
              </div>
            </div>
            
            <div class="stat-card">
              <div class="stat-icon verified">
                <i class="fas fa-check-circle"></i>
              </div>
              <div class="stat-info">
                <h3>Pagos Verificados</h3>
                <p class="stat-number">{{ estadisticas.verificados || 0 }}</p>
                <p class="stat-percent">{{ getPorcentaje(estadisticas.verificados, estadisticas.total) }}%</p>
              </div>
            </div>
            
            <div class="stat-card">
              <div class="stat-icon pending">
                <i class="fas fa-clock"></i>
              </div>
              <div class="stat-info">
                <h3>Pagos Pendientes</h3>
                <p class="stat-number">{{ estadisticas.pendientes || 0 }}</p>
                <p class="stat-percent">{{ getPorcentaje(estadisticas.pendientes, estadisticas.total) }}%</p>
              </div>
            </div>
            
            <div class="stat-card">
              <div class="stat-card capacity">
                <div class="stat-icon">
                  <i class="fas fa-bed"></i>
                </div>
                <div class="stat-info">
                  <h3>Capacidad Restante</h3>
                  <p class="stat-number">{{ estadisticas.capacidadRestante || 100 }}</p>
                  <p class="stat-percent">{{ getPorcentaje(estadisticas.capacidadRestante, 100) }}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Filtros y Búsqueda -->
      <section class="filters-section">
        <div class="container">
          <div class="filters-container">
            <div class="search-box">
              <i class="fas fa-search"></i>
              <input 
                type="text" 
                v-model="searchQuery" 
                placeholder="Buscar por nombre, email o código..."
                @input="applyFilters"
              >
            </div>
            
            <div class="filter-controls">
              <select v-model="filterEstado" @change="applyFilters" class="filter-select">
                <option value="">Todos los estados</option>
                <option value="pendiente">Pendiente</option>
                <option value="verificado">Verificado</option>
                <option value="rechazado">Rechazado</option>
              </select>
              
              <select v-model="filterComite" @change="applyFilters" class="filter-select">
                <option value="">Todos los comités</option>
                <option v-for="comite in comitesUnicos" :key="comite" :value="comite">{{ comite }}</option>
              </select>
              
              <input 
                type="date" 
                v-model="filterFecha" 
                @change="applyFilters"
                class="filter-date"
              >
            </div>
          </div>
        </div>
      </section>

      <!-- Tabla de Inscripciones -->
      <section class="table-section">
        <div class="container">
          <div class="table-container">
            <div class="table-header">
              <h3>Inscripciones ({{ filteredInscripciones.length }})</h3>
              <div class="table-actions">
                <button @click="exportToCSV" class="btn btn-secondary">
                  <i class="fas fa-download"></i> Exportar CSV
                </button>
                <button @click="exportEmails" class="btn btn-secondary">
                  <i class="fas fa-envelope"></i> Exportar Correos
                </button>
              </div>
            </div>
            
            <div class="table-responsive">
              <table class="inscripciones-table">
                <thead>
                  <tr>
                    <th @click="sortBy('nombre')" class="sortable">
                      Nombre
                      <i v-if="sortField === 'nombre'" :class="sortIcon"></i>
                    </th>
                    <th @click="sortBy('email')" class="sortable">
                      Email
                      <i v-if="sortField === 'email'" :class="sortIcon"></i>
                    </th>
                    <th>Teléfono</th>
                    <th @click="sortBy('codigoAcceso')" class="sortable">
                      Código
                      <i v-if="sortField === 'codigoAcceso'" :class="sortIcon"></i>
                    </th>
                    <th>Comités</th>
                    <th @click="sortBy('fechaInscripcion')" class="sortable">
                      Fecha
                      <i v-if="sortField === 'fechaInscripcion'" :class="sortIcon"></i>
                    </th>
                    <th>Estado</th>
                    <th>Comprobante</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="inscripcion in paginatedInscripciones" :key="inscripcion._id">
                    <td>
                      <div class="user-info">
                        <div class="user-avatar">
                          {{ getInitials(inscripcion.nombre) }}
                        </div>
                        <div class="user-details">
                          <strong>{{ inscripcion.nombre }}</strong>
                          <small>Edad: {{ inscripcion.edad }}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <a :href="`mailto:${inscripcion.email}`" class="email-link">
                        {{ inscripcion.email }}
                      </a>
                    </td>
                    <td>
                      <a :href="`tel:${inscripcion.telefono}`" class="phone-link">
                        {{ inscripcion.telefono }}
                      </a>
                    </td>
                    <td>
                      <code class="codigo-badge">{{ inscripcion.codigoAcceso }}</code>
                    </td>
                    <td>
                      <div class="comites-list">
                        <span 
                          v-for="comite in inscripcion.comites" 
                          :key="comite" 
                          class="comite-badge"
                        >
                          {{ comite }}
                        </span>
                      </div>
                    </td>
                    <td>
                      {{ formatDate(inscripcion.fechaInscripcion) }}
                    </td>
                    <td>
                      <span :class="['status-badge', inscripcion.estadoPago]">
                        {{ getEstadoText(inscripcion.estadoPago) }}
                      </span>
                    </td>
                    <td>
                      <button 
                        v-if="inscripcion.comprobanteUrl"
                        @click="viewComprobante(inscripcion)"
                        class="btn-view"
                      >
                        <i class="fas fa-eye"></i> Ver
                      </button>
                      <span v-else class="no-file">Sin archivo</span>
                    </td>
                    <td>
                      <div class="action-buttons">
                        <button 
                          v-if="inscripcion.estadoPago === 'pendiente'"
                          @click="verificarPago(inscripcion._id)"
                          class="btn-action verify"
                          title="Verificar pago"
                        >
                          <i class="fas fa-check"></i>
                        </button>
                        
                        <button 
                          v-if="inscripcion.estadoPago === 'pendiente'"
                          @click="rechazarPago(inscripcion._id)"
                          class="btn-action reject"
                          title="Rechazar pago"
                        >
                          <i class="fas fa-times"></i>
                        </button>
                        
                        <button 
                          @click="viewDetails(inscripcion)"
                          class="btn-action details"
                          title="Ver detalles"
                        >
                          <i class="fas fa-info-circle"></i>
                        </button>
                        
                        <button 
                          @click="sendReminder(inscripcion)"
                          class="btn-action reminder"
                          title="Enviar recordatorio"
                        >
                          <i class="fas fa-envelope"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                  
                  <tr v-if="filteredInscripciones.length === 0">
                    <td colspan="9" class="empty-state">
                      <i class="fas fa-inbox"></i>
                      <p>No se encontraron inscripciones</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <!-- Paginación -->
            <div class="pagination" v-if="totalPages > 1">
              <button 
                @click="prevPage" 
                :disabled="currentPage === 1"
                class="pagination-btn"
              >
                <i class="fas fa-chevron-left"></i>
              </button>
              
              <template v-for="page in visiblePages" :key="page">
                <button 
                  @click="goToPage(page)"
                  :class="['pagination-btn', { active: currentPage === page }]"
                >
                  {{ page }}
                </button>
              </template>
              
              <button 
                @click="nextPage" 
                :disabled="currentPage === totalPages"
                class="pagination-btn"
              >
                <i class="fas fa-chevron-right"></i>
              </button>
              
              <span class="page-info">
                Página {{ currentPage }} de {{ totalPages }}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Detalles Modal -->
      <div v-if="showDetailsModal" class="modal-overlay" @click="closeDetailsModal">
        <div class="modal-content large" @click.stop>
          <div class="modal-header">
            <h3>Detalles de Inscripción</h3>
            <button class="modal-close" @click="closeDetailsModal">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <div class="modal-body" v-if="selectedInscripcion">
            <div class="details-grid">
              <div class="details-section">
                <h4><i class="fas fa-user"></i> Información Personal</h4>
                <div class="details-list">
                  <div class="detail-item">
                    <span class="detail-label">Nombre:</span>
                    <span class="detail-value">{{ selectedInscripcion.nombre }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Email:</span>
                    <span class="detail-value">{{ selectedInscripcion.email }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Teléfono:</span>
                    <span class="detail-value">{{ selectedInscripcion.telefono }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Edad:</span>
                    <span class="detail-value">{{ selectedInscripcion.edad }} años</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Iglesia:</span>
                    <span class="detail-value">{{ selectedInscripcion.iglesia || 'No especificada' }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Alergias/Condiciones:</span>
                    <span class="detail-value">{{ selectedInscripcion.alergias || 'Ninguna' }}</span>
                  </div>
                </div>
              </div>
              
              <div class="details-section">
                <h4><i class="fas fa-campground"></i> Información del Campamento</h4>
                <div class="details-list">
                  <div class="detail-item">
                    <span class="detail-label">Código:</span>
                    <span class="detail-value codigo">{{ selectedInscripcion.codigoAcceso }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Fecha de inscripción:</span>
                    <span class="detail-value">{{ formatDateTime(selectedInscripcion.fechaInscripcion) }}</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Estado de pago:</span>
                    <span :class="['detail-value', 'status', selectedInscripcion.estadoPago]">
                      {{ getEstadoText(selectedInscripcion.estadoPago) }}
                    </span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">Monto pagado:</span>
                    <span class="detail-value">${{ selectedInscripcion.montoPagado || 150 }}</span>
                  </div>
                </div>
              </div>
              
              <div class="details-section full-width">
                <h4><i class="fas fa-hands-helping"></i> Comités de Servicio</h4>
                <div class="comites-display">
                  <span 
                    v-for="comite in selectedInscripcion.comites" 
                    :key="comite" 
                    class="comite-display"
                  >
                    <i class="fas fa-check"></i> {{ getComiteNombre(comite) }}
                  </span>
                  <span v-if="selectedInscripcion.comites.length === 0" class="no-comites">
                    No seleccionó comités
                  </span>
                </div>
              </div>
              
              <div class="details-section full-width" v-if="selectedInscripcion.notas">
                <h4><i class="fas fa-sticky-note"></i> Notas Adicionales</h4>
                <div class="notes-content">
                  {{ selectedInscripcion.notas }}
                </div>
              </div>
            </div>
            
            <div class="modal-actions">
              <button 
                v-if="selectedInscripcion.estadoPago === 'pendiente'"
                @click="verificarPago(selectedInscripcion._id)"
                class="btn btn-primary"
              >
                <i class="fas fa-check"></i> Verificar Pago
              </button>
              <button 
                v-if="selectedInscripcion.estadoPago === 'pendiente'"
                @click="rechazarPago(selectedInscripcion._id)"
                class="btn btn-danger"
              >
                <i class="fas fa-times"></i> Rechazar Pago
              </button>
              <button @click="sendEmail(selectedInscripcion)" class="btn btn-secondary">
                <i class="fas fa-envelope"></i> Enviar Email
              </button>
              <button @click="downloadDetails(selectedInscripcion)" class="btn btn-secondary">
                <i class="fas fa-download"></i> Descargar PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal de Comprobante -->
      <div v-if="showComprobanteModal" class="modal-overlay" @click="closeComprobanteModal">
        <div class="modal-content" @click.stop>
          <div class="modal-header">
            <h3>Comprobante de Pago</h3>
            <button class="modal-close" @click="closeComprobanteModal">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <div class="modal-body" v-if="selectedInscripcion">
            <div class="comprobante-info">
              <p><strong>Nombre:</strong> {{ selectedInscripcion.nombre }}</p>
              <p><strong>Código:</strong> {{ selectedInscripcion.codigoAcceso }}</p>
              <p><strong>Fecha de inscripción:</strong> {{ formatDate(selectedInscripcion.fechaInscripcion) }}</p>
            </div>
            
            <div class="comprobante-viewer">
              <div class="comprobante-placeholder">
                <i class="fas fa-file-invoice-dollar"></i>
                <p>Comprobante de pago</p>
                <a 
                  :href="selectedInscripcion.comprobanteUrl" 
                  target="_blank" 
                  class="btn btn-primary"
                >
                  <i class="fas fa-external-link-alt"></i> Ver Archivo Original
                </a>
              </div>
            </div>
            
            <div class="comprobante-actions">
              <button @click="approveComprobante" class="btn btn-primary">
                <i class="fas fa-check"></i> Aprobar Comprobante
              </button>
              <button @click="rejectComprobante" class="btn btn-danger">
                <i class="fas fa-times"></i> Rechazar Comprobante
              </button>
              <button @click="requestNewComprobante" class="btn btn-secondary">
                <i class="fas fa-redo"></i> Solicitar Nuevo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useInscripcionesStore } from '../store/inscripciones'

const store = useInscripcionesStore()
const loading = ref(false)
const loginLoading = ref(false)
const loginError = ref('')
const isAuthenticated = ref(false)

// Login
const login = reactive({
  username: '',
  password: ''
})

// Filtros
const searchQuery = ref('')
const filterEstado = ref('')
const filterComite = ref('')
const filterFecha = ref('')

// Paginación
const currentPage = ref(1)
const itemsPerPage = 10

// Ordenamiento
const sortField = ref('fechaInscripcion')
const sortDirection = ref('desc')

// Modales
const showDetailsModal = ref(false)
const showComprobanteModal = ref(false)
const selectedInscripcion = ref(null)

// Datos
const estadisticas = computed(() => store.estadisticas)
const inscripciones = computed(() => store.inscripciones)

// Comités únicos para filtro
const comitesUnicos = computed(() => {
  const comites = new Set()
  inscripciones.value.forEach(insc => {
    insc.comites?.forEach(comite => comites.add(comite))
  })
  return Array.from(comites)
})

// Inscripciones filtradas
const filteredInscripciones = computed(() => {
  let filtered = [...inscripciones.value]
  
  // Filtro por búsqueda
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(insc => 
      insc.nombre.toLowerCase().includes(query) ||
      insc.email.toLowerCase().includes(query) ||
      insc.codigoAcceso.toLowerCase().includes(query) ||
      insc.telefono.includes(query)
    )
  }
  
  // Filtro por estado
  if (filterEstado.value) {
    filtered = filtered.filter(insc => insc.estadoPago === filterEstado.value)
  }
  
  // Filtro por comité
  if (filterComite.value) {
    filtered = filtered.filter(insc => 
      insc.comites?.includes(filterComite.value)
    )
  }
  
  // Filtro por fecha
  if (filterFecha.value) {
    const filterDate = new Date(filterFecha.value).toDateString()
    filtered = filtered.filter(insc => 
      new Date(insc.fechaInscripcion).toDateString() === filterDate
    )
  }
  
  // Ordenamiento
  filtered.sort((a, b) => {
    let aVal = a[sortField.value]
    let bVal = b[sortField.value]
    
    if (sortField.value === 'fechaInscripcion') {
      aVal = new Date(aVal)
      bVal = new Date(bVal)
    }
    
    if (sortDirection.value === 'asc') {
      return aVal > bVal ? 1 : -1
    } else {
      return aVal < bVal ? 1 : -1
    }
  })
  
  return filtered
})

// Paginación
const totalPages = computed(() => 
  Math.ceil(filteredInscripciones.value.length / itemsPerPage)
)

const paginatedInscripciones = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredInscripciones.value.slice(start, end)
})

const visiblePages = computed(() => {
  const pages = []
  const maxVisible = 5
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2))
  let end = Math.min(totalPages.value, start + maxVisible - 1)
  
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const sortIcon = computed(() => 
  sortDirection.value === 'asc' ? 'fas fa-arrow-up' : 'fas fa-arrow-down'
)

// Métodos
const handleLogin = async () => {
  loginLoading.value = true
  loginError.value = ''
  
  try {
    // En producción, esto sería una llamada a la API
    if (login.username === 'admin' && login.password === 'admin123') {
      localStorage.setItem('adminToken', 'dummy-token')
      isAuthenticated.value = true
      await loadData()
    } else {
      loginError.value = 'Credenciales incorrectas'
    }
  } catch (error) {
    loginError.value = 'Error al iniciar sesión'
    console.error(error)
  } finally {
    loginLoading.value = false
  }
}

const handleLogout = () => {
  localStorage.removeItem('adminToken')
  isAuthenticated.value = false
}

const loadData = async () => {
  loading.value = true
  try {
    await Promise.all([
      store.cargarInscripciones(),
      store.cargarEstadisticas()
    ])
  } catch (error) {
    console.error('Error cargando datos:', error)
  } finally {
    loading.value = false
  }
}

const refreshData = () => {
  loadData()
}

const applyFilters = () => {
  currentPage.value = 1
}

const sortBy = (field) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortField.value = field
    sortDirection.value = 'asc'
  }
}

const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}

const goToPage = (page) => {
  currentPage.value = page
}

const getInitials = (name) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('es-ES')
}

const formatDateTime = (dateString) => {
  return new Date(dateString).toLocaleString('es-ES')
}

const getEstadoText = (estado) => {
  const estados = {
    pendiente: 'Pendiente',
    verificado: 'Verificado',
    rechazado: 'Rechazado'
  }
  return estados[estado] || estado
}

const getPorcentaje = (valor, total) => {
  if (!total) return 0
  return Math.round((valor / total) * 100)
}

const getChangeClass = (change) => {
  if (change > 0) return 'positive'
  if (change < 0) return 'negative'
  return 'neutral'
}

const getChangeIcon = (change) => {
  if (change > 0) return 'fas fa-arrow-up'
  if (change < 0) return 'fas fa-arrow-down'
  return 'fas fa-minus'
}

const getComiteNombre = (id) => {
  const comitesMap = {
    limpieza: 'Limpieza',
    sonido: 'Sonido',
    cocina: 'Cocina',
    logistica: 'Logística',
    decoracion: 'Decoración',
    'primeros-auxilios': 'Primeros Auxilios'
  }
  return comitesMap[id] || id
}

const verificarPago = async (id) => {
  if (confirm('¿Marcar este pago como verificado?')) {
    try {
      await store.actualizarEstadoPago(id, 'verificado')
    } catch (error) {
      alert('Error al verificar pago')
    }
  }
}

const rechazarPago = async (id) => {
  if (confirm('¿Rechazar este pago?')) {
    try {
      await store.actualizarEstadoPago(id, 'rechazado')
    } catch (error) {
      alert('Error al rechazar pago')
    }
  }
}

const viewDetails = (inscripcion) => {
  selectedInscripcion.value = inscripcion
  showDetailsModal.value = true
}

const closeDetailsModal = () => {
  showDetailsModal.value = false
  selectedInscripcion.value = null
}

const viewComprobante = (inscripcion) => {
  selectedInscripcion.value = inscripcion
  showComprobanteModal.value = true
}

const closeComprobanteModal = () => {
  showComprobanteModal.value = false
  selectedInscripcion.value = null
}

const approveComprobante = () => {
  if (selectedInscripcion.value) {
    verificarPago(selectedInscripcion.value._id)
    closeComprobanteModal()
  }
}

const rejectComprobante = () => {
  if (selectedInscripcion.value) {
    rechazarPago(selectedInscripcion.value._id)
    closeComprobanteModal()
  }
}

const requestNewComprobante = () => {
  alert('Se enviará un correo solicitando nuevo comprobante')
  closeComprobanteModal()
}

const sendEmail = (inscripcion) => {
  window.location.href = `mailto:${inscripcion.email}?subject=Campamento JOAD 2026`
}

const sendReminder = (inscripcion) => {
  if (confirm(`¿Enviar recordatorio a ${inscripcion.nombre}?`)) {
    alert('Recordatorio enviado')
  }
}

const downloadDetails = (inscripcion) => {
  alert('Descargando detalles en PDF...')
}

const exportToCSV = () => {
  const headers = ['Nombre', 'Email', 'Teléfono', 'Edad', 'Código', 'Comités', 'Fecha', 'Estado', 'Iglesia']
  const rows = filteredInscripciones.value.map(insc => [
    insc.nombre,
    insc.email,
    insc.telefono,
    insc.edad,
    insc.codigoAcceso,
    insc.comites?.join('; ') || '',
    formatDate(insc.fechaInscripcion),
    getEstadoText(insc.estadoPago),
    insc.iglesia || ''
  ])
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n')
  
  downloadFile(csvContent, 'inscripciones-joad.csv', 'text/csv')
}

const exportEmails = () => {
  const emails = filteredInscripciones.value.map(insc => insc.email).join('\n')
  downloadFile(emails, 'correos-joad.txt', 'text/plain')
}

const downloadFile = (content, filename, type) => {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Verificar autenticación al cargar
onMounted(() => {
  const token = localStorage.getItem('adminToken')
  if (token) {
    isAuthenticated.value = true
    loadData()
  }
})
</script>

<style scoped>
.admin-panel {
  min-height: 100vh;
  background: var(--light);
}

/* Login */
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 2rem;
}

.login-card {
  background: white;
  border-radius: 1rem;
  padding: 3rem;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.login-header h2 {
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.login-header p {
  color: var(--text);
}

.login-form .form-group {
  margin-bottom: 1.5rem;
}

.login-form label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--dark);
}

.login-form input {
  width: 100%;
  padding: 0.875rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  font-size: 1rem;
}

.login-form input:focus {
  outline: none;
  border-color: var(--secondary);
}

.error-message {
  background: rgba(229, 62, 62, 0.1);
  color: var(--danger);
  padding: 0.75rem;
  border-radius: 0.5rem;
  margin-top: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}

/* Admin Container */
.admin-container {
  padding-bottom: 3rem;
}

.admin-header {
  background: var(--dark);
  color: white;
  padding: 1.5rem 0;
  margin-bottom: 2rem;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.admin-brand h1 {
  color: white;
  margin-bottom: 0.25rem;
  font-size: 1.5rem;
}

.admin-brand p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.875rem;
}

.admin-actions {
  display: flex;
  gap: 0.75rem;
}

/* Estadísticas */
.stats-section {
  margin-bottom: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.stat-card {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid var(--border);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
  flex-shrink: 0;
}

.stat-icon.total {
  background: linear-gradient(135deg, var(--primary), #4a5568);
}

.stat-icon.verified {
  background: linear-gradient(135deg, var(--success), #38a169);
}

.stat-icon.pending {
  background: linear-gradient(135deg, var(--warning), #d69e2e);
}

.stat-icon.capacity {
  background: linear-gradient(135deg, var(--secondary), #e53e3e);
}

.stat-info {
  flex: 1;
}

.stat-info h3 {
  font-size: 0.875rem;
  color: var(--text);
  margin-bottom: 0.25rem;
  font-weight: 600;
}

.stat-number {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--dark);
  margin-bottom: 0.25rem;
}

.stat-percent {
  font-size: 0.875rem;
  color: var(--text);
}

.stat-change {
  font-size: 0.75rem;
}

.positive {
  color: var(--success);
}

.negative {
  color: var(--danger);
}

.neutral {
  color: var(--text);
}

/* Filtros */
.filters-section {
  margin-bottom: 2rem;
}

.filters-container {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.search-box {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--light);
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
}

.search-box i {
  color: var(--text);
}

.search-box input {
  flex: 1;
  border: none;
  background: none;
  outline: none;
  font-size: 1rem;
  color: var(--dark);
}

.filter-controls {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-select,
.filter-date {
  padding: 0.5rem 1rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  font-size: 0.875rem;
  background: white;
  color: var(--dark);
}

.filter-select:focus,
.filter-date:focus {
  outline: none;
  border-color: var(--secondary);
}

/* Tabla */
.table-section {
  margin-bottom: 3rem;
}

.table-container {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
  gap: 1rem;
}

.table-header h3 {
  margin: 0;
  color: var(--primary);
}

.table-actions {
  display: flex;
  gap: 0.75rem;
}

.table-responsive {
  overflow-x: auto;
}

.inscripciones-table {
  width: 100%;
  border-collapse: collapse;
}

.inscripciones-table th,
.inscripciones-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid var(--border);
}

.inscripciones-table th {
  background: var(--light);
  font-weight: 600;
  color: var(--dark);
  position: sticky;
  top: 0;
}

.sortable {
  cursor: pointer;
  user-select: none;
}

.sortable:hover {
  background: var(--border);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-avatar {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 0.875rem;
  flex-shrink: 0;
}

.user-details {
  display: flex;
  flex-direction: column;
}

.user-details strong {
  color: var(--dark);
  margin-bottom: 0.125rem;
}

.user-details small {
  color: var(--text);
  font-size: 0.75rem;
}

.email-link,
.phone-link {
  color: var(--secondary);
  text-decoration: none;
}

.email-link:hover,
.phone-link:hover {
  text-decoration: underline;
}

.codigo-badge {
  background: var(--light);
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-family: monospace;
  font-size: 0.875rem;
  color: var(--primary);
}

.comites-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.comite-badge {
  background: rgba(229, 62, 62, 0.1);
  color: var(--secondary);
  padding: 0.25rem 0.5rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.status-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.pendiente {
  background: rgba(214, 158, 46, 0.1);
  color: var(--warning);
}

.status-badge.verificado {
  background: rgba(56, 161, 105, 0.1);
  color: var(--success);
}

.status-badge.rechazado {
  background: rgba(229, 62, 62, 0.1);
  color: var(--danger);
}

.btn-view {
  background: var(--primary);
  color: white;
  border: none;
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.btn-view:hover {
  background: #2d3748;
}

.no-file {
  color: var(--text);
  font-size: 0.875rem;
  opacity: 0.7;
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.btn-action {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 0.375rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.3s;
}

.btn-action.verify {
  background: rgba(56, 161, 105, 0.1);
  color: var(--success);
}

.btn-action.verify:hover {
  background: var(--success);
  color: white;
}

.btn-action.reject {
  background: rgba(229, 62, 62, 0.1);
  color: var(--danger);
}

.btn-action.reject:hover {
  background: var(--danger);
  color: white;
}

.btn-action.details {
  background: rgba(26, 54, 93, 0.1);
  color: var(--primary);
}

.btn-action.details:hover {
  background: var(--primary);
  color: white;
}

.btn-action.reminder {
  background: rgba(214, 158, 46, 0.1);
  color: var(--accent);
}

.btn-action.reminder:hover {
  background: var(--accent);
  color: white;
}

.empty-state {
  text-align: center;
  padding: 4rem 1rem;
  color: var(--text);
}

.empty-state i {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

/* Paginación */
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1.5rem;
  border-top: 1px solid var(--border);
  flex-wrap: wrap;
}

.pagination-btn {
  width: 36px;
  height: 36px;
  border: 1px solid var(--border);
  background: white;
  border-radius: 0.375rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.3s;
}

.pagination-btn:hover:not(:disabled) {
  border-color: var(--secondary);
  color: var(--secondary);
}

.pagination-btn.active {
  background: var(--secondary);
  border-color: var(--secondary);
  color: white;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  margin-left: 1rem;
  color: var(--text);
  font-size: 0.875rem;
}

/* Modales */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-content {
  background: white;
  border-radius: 1rem;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content.large {
  max-width: 800px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid var(--border);
}

.modal-header h3 {
  margin: 0;
  color: var(--primary);
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.25rem;
  color: var(--text);
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 0.25rem;
}

.modal-close:hover {
  background: var(--light);
}

.modal-body {
  padding: 1.5rem;
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.details-section {
  background: var(--light);
  padding: 1.5rem;
  border-radius: 0.75rem;
}

.details-section.full-width {
  grid-column: 1 / -1;
}

.details-section h4 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--primary);
  margin-bottom: 1rem;
  font-size: 1rem;
}

.details-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.detail-label {
  font-weight: 600;
  color: var(--dark);
  font-size: 0.875rem;
  flex-shrink: 0;
  margin-right: 1rem;
}

.detail-value {
  color: var(--text);
  text-align: right;
  font-size: 0.875rem;
  word-break: break-word;
}

.detail-value.codigo {
  font-family: monospace;
  font-weight: 600;
  color: var(--primary);
}

.detail-value.status {
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.75rem;
  padding: 0.125rem 0.5rem;
  border-radius: 1rem;
}

.detail-value.status.pendiente {
  background: rgba(214, 158, 46, 0.1);
  color: var(--warning);
}

.detail-value.status.verificado {
  background: rgba(56, 161, 105, 0.1);
  color: var(--success);
}

.detail-value.status.rechazado {
  background: rgba(229, 62, 62, 0.1);
  color: var(--danger);
}

.comites-display {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.comite-display {
  background: white;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.comite-display i {
  color: var(--success);
}

.no-comites {
  color: var(--text);
  opacity: 0.7;
  font-style: italic;
}

.notes-content {
  background: white;
  padding: 1rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border);
  font-size: 0.875rem;
  line-height: 1.6;
  white-space: pre-wrap;
}

.modal-actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}

.modal-actions .btn {
  flex: 1;
  min-width: 140px;
  justify-content: center;
}

/* Comprobante Modal */
.comprobante-info {
  background: var(--light);
  padding: 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1.5rem;
}

.comprobante-info p {
  margin: 0.5rem 0;
}

.comprobante-viewer {
  border: 2px dashed var(--border);
  border-radius: 0.75rem;
  padding: 3rem 2rem;
  text-align: center;
  margin-bottom: 1.5rem;
}

.comprobante-placeholder i {
  font-size: 3rem;
  color: var(--primary);
  margin-bottom: 1rem;
}

.comprobante-placeholder p {
  margin-bottom: 1rem;
  color: var(--text);
}

.comprobante-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .details-grid {
    grid-template-columns: 1fr;
  }
  
  .detail-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
  
  .detail-value {
    text-align: left;
  }
  
  .modal-actions .btn {
    min-width: 100%;
  }
  
  .comprobante-actions .btn {
    min-width: 100%;
  }
}
</style>