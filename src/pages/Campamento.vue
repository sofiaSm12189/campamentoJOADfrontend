<template>
  <div class="campamento">
    <!-- Hero Campamento -->
    <section class="hero-campamento">
      <div class="container">
        <div class="hero-content">
          <h1>Campamento JOAD 2026</h1>
          <p class="hero-subtitle">15-20 de Julio, 2026 | Una experiencia que transformará tu vida</p>
          <div class="hero-actions">
            <a href="#inscripcion" class="btn btn-primary btn-large">
              <i class="fas fa-user-plus"></i> Inscríbete Ahora
            </a>
            <a :href="cronogramaUrl" download class="btn btn-secondary btn-large">
              <i class="fas fa-download"></i> Descargar Cronograma
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Información Rápida -->
    <section class="info-rapida">
      <div class="container">
        <div class="info-grid">
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-calendar"></i>
            </div>
            <h3>Fecha</h3>
            <p>15-20 de Julio, 2026</p>
          </div>
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-map-marker-alt"></i>
            </div>
            <h3>Lugar</h3>
            <p>Campamento Monte de los Olivos</p>
          </div>
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-dollar-sign"></i>
            </div>
            <h3>Costo</h3>
            <p>$150 por persona</p>
            <small>Todo incluido</small>
          </div>
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-users"></i>
            </div>
            <h3>Cupos</h3>
            <p>100 participantes</p>
            <small :class="cuposClass">{{ cuposRestantes }} cupos disponibles</small>
          </div>
        </div>
      </div>
    </section>

    <!-- Detalles del Campamento -->
    <section class="detalles-section">
      <div class="container">
        <h2 class="section-title">¿Qué incluye el campamento?</h2>
        <div class="detalles-grid">
          <div class="detalle-card">
            <h4><i class="fas fa-bed"></i> Alojamiento</h4>
            <p>Cabañas cómodas con todas las comodidades necesarias.</p>
          </div>
          <div class="detalle-card">
            <h4><i class="fas fa-utensils"></i> Alimentación</h4>
            <p>3 comidas diarias más meriendas. Opciones vegetarianas disponibles.</p>
          </div>
          <div class="detalle-card">
            <h4><i class="fas fa-book-bible"></i> Materiales</h4>
            <p>Libro de trabajo, Biblia y materiales de estudio incluidos.</p>
          </div>
          <div class="detalle-card">
            <h4><i class="fas fa-bus"></i> Transporte</h4>
            <p>Transporte ida y vuelta desde puntos estratégicos.</p>
          </div>
          <div class="detalle-card">
            <h4><i class="fas fa-tshirt"></i> Camiseta</h4>
            <p>Camiseta oficial del campamento JOAD 2026.</p>
          </div>
          <div class="detalle-card">
            <h4><i class="fas fa-heart"></i> Seguro Médico</h4>
            <p>Seguro médico básico durante toda la estadía.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Cronograma -->
    <section class="cronograma-section">
      <div class="container">
        <div class="section-header">
          <h2>Cronograma del Campamento</h2>
          <a :href="cronogramaUrl" download class="btn btn-primary">
            <i class="fas fa-file-pdf"></i> Descargar PDF
          </a>
        </div>
        
        <div class="cronograma">
          <div class="dia-cronograma" v-for="dia in cronograma" :key="dia.dia">
            <div class="dia-header">
              <h3>Día {{ dia.dia }}</h3>
              <span class="dia-fecha">{{ dia.fecha }}</span>
            </div>
            <div class="actividades">
              <div v-for="actividad in dia.actividades" :key="actividad.hora" class="actividad">
                <div class="actividad-hora">{{ actividad.hora }}</div>
                <div class="actividad-info">
                  <h4>{{ actividad.titulo }}</h4>
                  <p>{{ actividad.descripcion }}</p>
                  <span class="actividad-lugar">{{ actividad.lugar }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Formulario de Inscripción -->
    <section id="inscripcion" class="inscripcion-section">
      <div class="container">
        <h2 class="section-title">Formulario de Inscripción</h2>
        
        <form @submit.prevent="submitInscripcion" class="inscripcion-form">
          <div class="form-grid">
            <!-- Columna 1: Información Personal -->
            <div class="form-column">
              <div class="form-section">
                <h3><i class="fas fa-user"></i> Información Personal</h3>
                
                <div class="form-group">
                  <label for="nombre">Nombre Completo *</label>
                  <input 
                    type="text" 
                    id="nombre" 
                    v-model="form.nombre" 
                    required
                    placeholder="Ej: Juan Pérez Rodríguez"
                  >
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="email">Correo Electrónico *</label>
                    <input 
                      type="email" 
                      id="email" 
                      v-model="form.email" 
                      required
                      placeholder="ejemplo@correo.com"
                    >
                  </div>
                  <div class="form-group">
                    <label for="telefono">Teléfono *</label>
                    <input 
                      type="tel" 
                      id="telefono" 
                      v-model="form.telefono" 
                      required
                      placeholder="8888-8888"
                    >
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="edad">Edad *</label>
                    <input 
                      type="number" 
                      id="edad" 
                      v-model="form.edad" 
                      min="15" 
                      max="35" 
                      required
                      placeholder="18"
                    >
                  </div>
                  <div class="form-group">
                    <label for="iglesia">Iglesia a la que asiste</label>
                    <input 
                      type="text" 
                      id="iglesia" 
                      v-model="form.iglesia" 
                      placeholder="Opcional"
                    >
                  </div>
                </div>

                <div class="form-group">
                  <label for="alergias">Alergias o condiciones médicas</label>
                  <textarea 
                    id="alergias" 
                    v-model="form.alergias" 
                    rows="3"
                    placeholder="Información importante para nuestro equipo médico"
                  ></textarea>
                </div>
              </div>
            </div>

            <!-- Columna 2: Comités y Pago -->
            <div class="form-column">
              <!-- Comités de Servicio -->
              <div class="form-section">
                <h3><i class="fas fa-hands-helping"></i> Comités de Servicio</h3>
                <p class="form-description">
                  Selecciona en qué comité(s) te gustaría servir durante el campamento:
                </p>
                
                <div class="comites-grid">
                  <label class="comite-option" v-for="comite in comites" :key="comite.id">
                    <input 
                      type="checkbox" 
                      :value="comite.id" 
                      v-model="form.comites"
                    >
                    <div class="comite-content">
                      <div class="comite-icon">
                        <i :class="comite.icono"></i>
                      </div>
                      <div class="comite-info">
                        <h4>{{ comite.nombre }}</h4>
                        <p>{{ comite.descripcion }}</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <!-- Información de Pago -->
              <div class="form-section">
                <h3><i class="fas fa-credit-card"></i> Información de Pago</h3>
                
                <div class="pago-info-card">
                  <div class="pago-monto">
                    <span>Total a pagar:</span>
                    <span class="monto">$150</span>
                  </div>
                  
                  <div class="pago-metodos">
                    <h4>Métodos de pago:</h4>
                    <div class="metodo">
                      <div class="metodo-icon">
                        <i class="fas fa-mobile-alt"></i>
                      </div>
                      <div class="metodo-info">
                        <h5>Sinpe Móvil</h5>
                        <p><strong>Número:</strong> 8888-8888</p>
                        <p><strong>Nombre:</strong> JOAD Ministerio</p>
                      </div>
                    </div>
                    
                    <div class="metodo">
                      <div class="metodo-icon">
                        <i class="fas fa-university"></i>
                      </div>
                      <div class="metodo-info">
                        <h5>Transferencia Bancaria</h5>
                        <p><strong>Banco:</strong> Banco Nacional</p>
                        <p><strong>Cuenta:</strong> 123456789</p>
                        <p><strong>A nombre de:</strong> JOAD Ministerio</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="form-group">
                  <label for="comprobante">Comprobante de pago *</label>
                  <div class="file-upload">
                    <input 
                      type="file" 
                      id="comprobante" 
                      @change="handleFileUpload"
                      accept=".jpg,.jpeg,.png,.pdf"
                      required
                    >
                    <div class="file-info" v-if="form.comprobante">
                      <i class="fas fa-file"></i>
                      <span>{{ form.comprobante.name }}</span>
                      <button type="button" @click="removeFile" class="btn-remove">
                        <i class="fas fa-times"></i>
                      </button>
                    </div>
                    <div class="file-placeholder" v-else>
                      <i class="fas fa-cloud-upload-alt"></i>
                      <span>Haz clic para subir el comprobante</span>
                      <small>Formatos aceptados: JPG, PNG, PDF (máx. 5MB)</small>
                    </div>
                  </div>
                </div>

                <div class="form-group">
                  <label for="notas">Notas adicionales (opcional)</label>
                  <textarea 
                    id="notas" 
                    v-model="form.notas" 
                    rows="2"
                    placeholder="Información adicional que quieras compartir"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>

          <!-- Términos y Condiciones -->
          <div class="terminos-section">
            <label class="terminos-checkbox">
              <input type="checkbox" v-model="form.aceptaTerminos" required>
              <span>Acepto los <a href="#" @click.prevent="openTerminos">términos y condiciones</a> del campamento.</span>
            </label>
            
            <label class="terminos-checkbox">
              <input type="checkbox" v-model="form.autorizaFotos" required>
              <span>Autorizo el uso de mi imagen en fotografías y videos del campamento.</span>
            </label>
          </div>

          <!-- Botón de Envío -->
          <div class="form-submit">
            <button type="submit" class="btn btn-primary btn-large" :disabled="loading">
              <template v-if="loading">
                <i class="fas fa-spinner fa-spin"></i> Procesando...
              </template>
              <template v-else>
                <i class="fas fa-paper-plane"></i> Enviar Inscripción
              </template>
            </button>
          </div>
        </form>
      </div>
    </section>

    <!-- Modal de Confirmación -->
    <div v-if="showModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2><i class="fas fa-check-circle"></i> ¡Inscripción Exitosa!</h2>
          <button class="modal-close" @click="closeModal">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="modal-body">
          <div class="codigo-acceso">
            <h3>Tu código de acceso es:</h3>
            <div class="codigo">{{ codigoAcceso }}</div>
            <p class="codigo-nota">Guarda este código, lo necesitarás para el check-in</p>
          </div>
          
          <div class="modal-info">
            <p><strong>¡Felicidades {{ form.nombre }}!</strong> Tu inscripción al Campamento JOAD 2026 ha sido registrada exitosamente.</p>
            
            <div class="info-detalles">
              <h4>Detalles importantes:</h4>
              <ul>
                <li><i class="fas fa-envelope"></i> Hemos enviado toda la información a <strong>{{ form.email }}</strong></li>
                <li><i class="fas fa-file-pdf"></i> El cronograma completo está adjunto en el correo</li>
                <li><i class="fas fa-clock"></i> El estado de tu pago será verificado en las próximas 48 horas</li>
                <li><i class="fas fa-phone"></i> Recibirás un correo de confirmación una vez verificado el pago</li>
              </ul>
            </div>
            
            <div class="next-steps">
              <h4>Próximos pasos:</h4>
              <ol>
                <li>Revisa tu correo electrónico (incluido spam)</li>
                <li>Guarda tu código de acceso en un lugar seguro</li>
                <li>Prepara tu equipamiento para el campamento</li>
                <li>Llega 30 minutos antes el día del check-in</li>
              </ol>
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <button @click="closeModal" class="btn btn-primary">
            <i class="fas fa-check"></i> Entendido
          </button>
          <a :href="cronogramaUrl" download class="btn btn-secondary">
            <i class="fas fa-download"></i> Descargar Cronograma
          </a>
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
const showModal = ref(false)
const codigoAcceso = ref('')
const cuposRestantes = ref(100)

const cronogramaUrl = '/pdf/cronograma-campamento-2026.pdf'

const cronograma = ref([
  {
    dia: 1,
    fecha: '15 Julio',
    actividades: [
      { hora: '8:00 AM', titulo: 'Check-in y Registro', descripcion: 'Recepción de participantes', lugar: 'Entrada Principal' },
      { hora: '10:00 AM', titulo: 'Ceremonia de Apertura', descripcion: 'Bienvenida y orientación', lugar: 'Auditorio' },
      { hora: '12:00 PM', titulo: 'Almuerzo', descripcion: 'Tiempo de comida y socialización', lugar: 'Comedor' },
      { hora: '2:00 PM', titulo: 'Estudio Bíblico: Fundamentos', descripcion: 'Sesión 1: La base de nuestra fe', lugar: 'Salón 1' },
      { hora: '4:00 PM', titulo: 'Actividades Grupales', descripcion: 'Juegos y rompehielos', lugar: 'Cancha' },
      { hora: '7:00 PM', titulo: 'Noche de Adoración', descripcion: 'Alabanza y predicación', lugar: 'Auditorio' }
    ]
  },
  {
    dia: 2,
    fecha: '16 Julio',
    actividades: [
      { hora: '7:00 AM', titulo: 'Devocional Matutino', descripcion: 'Tiempo personal con Dios', lugar: 'Capilla' },
      { hora: '9:00 AM', titulo: 'Taller: Vida de Oración', descripcion: 'Cómo desarrollar una vida de oración efectiva', lugar: 'Salón 2' },
      { hora: '2:00 PM', titulo: 'Actividades al Aire Libre', descripcion: 'Senderismo y deportes', lugar: 'Área Recreativa' },
      { hora: '7:00 PM', titulo: 'Fogata de Comunión', descripcion: 'Testimonios y alabanza alrededor del fuego', lugar: 'Fogata' }
    ]
  }
])

const comites = ref([
  { id: 'limpieza', nombre: 'Limpieza', descripcion: 'Mantenimiento de áreas comunes', icono: 'fas fa-broom' },
  { id: 'sonido', nombre: 'Sonido', descripcion: 'Equipo técnico de audio', icono: 'fas fa-volume-up' },
  { id: 'cocina', nombre: 'Cocina', descripcion: 'Preparación y servicio de alimentos', icono: 'fas fa-utensils' },
  { id: 'logistica', nombre: 'Logística', descripcion: 'Organización y coordinación', icono: 'fas fa-clipboard-list' },
  { id: 'decoracion', nombre: 'Decoración', descripcion: 'Ambientación de espacios', icono: 'fas fa-paint-brush' },
  { id: 'primeros-auxilios', nombre: 'Primeros Auxilios', descripcion: 'Apoyo en salud básica', icono: 'fas fa-first-aid' }
])

const form = reactive({
  nombre: '',
  email: '',
  telefono: '',
  edad: '',
  iglesia: '',
  alergias: '',
  comites: [],
  comprobante: null,
  notas: '',
  aceptaTerminos: false,
  autorizaFotos: false
})

const cuposClass = computed(() => {
  if (cuposRestantes.value > 20) return 'text-success'
  if (cuposRestantes.value > 10) return 'text-warning'
  return 'text-danger'
})

const generarCodigoAcceso = () => {
  const randomNum = Math.floor(Math.random() * 101).toString().padStart(3, '0')
  return `${randomNum}IDN`
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    // Validar tamaño (5MB máximo)
    if (file.size > 5 * 1024 * 1024) {
      alert('El archivo es demasiado grande. Máximo 5MB.')
      return
    }
    
    // Validar tipo
    const validTypes = ['image/jpeg', 'image/png', 'application/pdf']
    if (!validTypes.includes(file.type)) {
      alert('Formato no válido. Solo JPG, PNG o PDF.')
      return
    }
    
    form.comprobante = file
  }
}

const removeFile = () => {
  form.comprobante = null
  // Limpiar el input file
  const fileInput = document.getElementById('comprobante')
  if (fileInput) fileInput.value = ''
}

const openTerminos = () => {
  // Aquí podrías abrir un modal con los términos
  alert('Términos y condiciones: \n1. El pago es no reembolsable\n2. Se requiere conducta apropiada\n3. Seguir las reglas del campamento\n4. Respetar a líderes y compañeros')
}

const submitInscripcion = async () => {
  // Validaciones básicas
  if (!form.aceptaTerminos || !form.autorizaFotos) {
    alert('Debes aceptar los términos y condiciones para continuar.')
    return
  }
  
  if (form.comites.length === 0) {
    alert('Por favor selecciona al menos un comité de servicio.')
    return
  }
  
  if (!form.comprobante) {
    alert('Debes subir el comprobante de pago.')
    return
  }
  
  loading.value = true
  
  try {
    // Generar código de acceso
    codigoAcceso.value = generarCodigoAcceso()
    
    // Crear FormData para enviar archivo
    const formData = new FormData()
    formData.append('nombre', form.nombre)
    formData.append('email', form.email)
    formData.append('telefono', form.telefono)
    formData.append('edad', form.edad)
    formData.append('iglesia', form.iglesia || '')
    formData.append('alergias', form.alergias || '')
    formData.append('comites', JSON.stringify(form.comites))
    formData.append('notas', form.notas || '')
    formData.append('codigoAcceso', codigoAcceso.value)
    
    if (form.comprobante) {
      formData.append('comprobante', form.comprobante)
    }
    
    // Enviar al backend
    await store.enviarInscripcion(formData)
    
    // Actualizar cupos disponibles
    cuposRestantes.value -= 1
    
    // Mostrar modal de confirmación
    showModal.value = true
    
    // Resetear formulario
    Object.keys(form).forEach(key => {
      if (key === 'comites') {
        form[key] = []
      } else if (key !== 'aceptaTerminos' && key !== 'autorizaFotos') {
        form[key] = ''
      }
    })
    form.aceptaTerminos = false
    form.autorizaFotos = false
    
  } catch (error) {
    console.error('Error en inscripción:', error)
    alert(`Error: ${error.response?.data?.error || 'No se pudo completar la inscripción'}`)
  } finally {
    loading.value = false
  }
}

const closeModal = () => {
  showModal.value = false
}

onMounted(async () => {
  // Cargar estadísticas para obtener cupos restantes
  try {
    await store.cargarEstadisticas()
    cuposRestantes.value = store.estadisticas.capacidadRestante || 100
  } catch (error) {
    console.error('Error cargando estadísticas:', error)
  }
})
</script>

<style scoped>
.campamento {
  padding-top: 2rem;
}

.hero-campamento {
  background: linear-gradient(135deg, var(--primary), var(--dark));
  color: white;
  padding: 6rem 0;
  text-align: center;
  border-radius: 0 0 2rem 2rem;
  margin-bottom: 4rem;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-campamento h1 {
  color: white;
  font-size: 3.5rem;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 3rem;
  opacity: 0.9;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-large {
  padding: 1rem 2.5rem;
  font-size: 1.125rem;
}

.info-rapida {
  padding: 4rem 0;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.info-card {
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid var(--border);
  transition: transform 0.3s;
}

.info-card:hover {
  transform: translateY(-5px);
}

.info-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, var(--secondary), var(--accent));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  color: white;
  font-size: 1.75rem;
}

.info-card h3 {
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.info-card p {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--dark);
  margin-bottom: 0.25rem;
}

.info-card small {
  color: var(--text);
  font-size: 0.875rem;
}

.text-success {
  color: var(--success);
}

.text-warning {
  color: var(--warning);
}

.text-danger {
  color: var(--danger);
}

.detalles-section {
  padding: 5rem 0;
  background: var(--light);
}

.section-title {
  text-align: center;
  margin-bottom: 3rem;
  color: var(--primary);
  font-size: 2.5rem;
}

.detalles-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.detalle-card {
  background: white;
  padding: 1.5rem;
  border-radius: 1rem;
  border-left: 4px solid var(--secondary);
}

.detalle-card h4 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--primary);
  margin-bottom: 0.75rem;
}

.detalle-card i {
  color: var(--secondary);
}

.cronograma-section {
  padding: 5rem 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.cronograma {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.dia-cronograma {
  border-bottom: 1px solid var(--border);
}

.dia-cronograma:last-child {
  border-bottom: none;
}

.dia-header {
  background: var(--light);
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dia-header h3 {
  margin: 0;
  color: var(--primary);
}

.dia-fecha {
  background: var(--primary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 2rem;
  font-weight: 600;
}

.actividades {
  padding: 1.5rem;
}

.actividad {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border);
}

.actividad:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.actividad-hora {
  background: var(--secondary);
  color: white;
  padding: 0.5rem;
  border-radius: 0.5rem;
  text-align: center;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.actividad-info h4 {
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.actividad-info p {
  color: var(--text);
  margin-bottom: 0.5rem;
}

.actividad-lugar {
  font-size: 0.875rem;
  color: var(--secondary);
  font-weight: 600;
}

.inscripcion-section {
  padding: 5rem 0;
  background: var(--light);
}

.inscripcion-form {
  background: white;
  border-radius: 1rem;
  padding: 3rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.form-column {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-section {
  background: var(--light);
  padding: 2rem;
  border-radius: 1rem;
}

.form-section h3 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--primary);
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--dark);
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 0.875rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--secondary);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-description {
  color: var(--text);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.comites-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.comite-option {
  display: block;
  cursor: pointer;
}

.comite-option input {
  display: none;
}

.comite-content {
  background: white;
  padding: 1rem;
  border: 2px solid var(--border);
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s;
}

.comite-option input:checked + .comite-content {
  border-color: var(--secondary);
  background: rgba(229, 62, 62, 0.05);
}

.comite-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}

.comite-info h4 {
  color: var(--primary);
  margin-bottom: 0.25rem;
}

.comite-info p {
  color: var(--text);
  font-size: 0.875rem;
}

.pago-info-card {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  border: 2px solid var(--border);
}

.pago-monto {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}

.pago-monto span:first-child {
  font-weight: 600;
  color: var(--dark);
}

.monto {
  font-size: 2rem;
  font-weight: 800;
  color: var(--secondary);
}

.pago-metodos h4 {
  color: var(--primary);
  margin-bottom: 1rem;
}

.metodo {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 1rem;
  background: var(--light);
  border-radius: 0.5rem;
}

.metodo-icon {
  width: 40px;
  height: 40px;
  background: var(--primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.metodo-info h5 {
  color: var(--primary);
  margin-bottom: 0.25rem;
}

.metodo-info p {
  margin: 0.125rem 0;
  font-size: 0.875rem;
  color: var(--text);
}

.file-upload {
  border: 2px dashed var(--border);
  border-radius: 0.5rem;
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.3s;
}

.file-upload:hover {
  border-color: var(--secondary);
}

.file-upload input[type="file"] {
  display: none;
}

.file-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  color: var(--primary);
}

.btn-remove {
  background: none;
  border: none;
  color: var(--danger);
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 0.25rem;
}

.btn-remove:hover {
  background: rgba(229, 62, 62, 0.1);
}

.file-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: var(--text);
}

.file-placeholder i {
  font-size: 2rem;
  color: var(--primary);
}

.terminos-section {
  margin: 2rem 0;
  padding: 1.5rem;
  background: var(--light);
  border-radius: 0.5rem;
}

.terminos-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 1rem;
  cursor: pointer;
}

.terminos-checkbox:last-child {
  margin-bottom: 0;
}

.terminos-checkbox input {
  margin-top: 0.25rem;
}

.terminos-checkbox span {
  color: var(--text);
  line-height: 1.5;
}

.terminos-checkbox a {
  color: var(--secondary);
  text-decoration: underline;
}

.form-submit {
  text-align: center;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  padding: 1rem;
}

.modal-content {
  background: white;
  border-radius: 1rem;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  border-bottom: 1px solid var(--border);
}

.modal-header h2 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--success);
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text);
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 0.25rem;
}

.modal-close:hover {
  background: var(--light);
}

.modal-body {
  padding: 2rem;
}

.codigo-acceso {
  text-align: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, var(--primary), var(--dark));
  border-radius: 1rem;
  color: white;
}

.codigo-acceso h3 {
  color: white;
  margin-bottom: 1rem;
}

.codigo {
  font-size: 4rem;
  font-weight: 800;
  letter-spacing: 0.25rem;
  color: var(--accent);
  margin: 1rem 0;
  font-family: monospace;
}

.codigo-nota {
  opacity: 0.9;
  font-size: 0.875rem;
}

.modal-info {
  margin-bottom: 2rem;
}

.info-detalles,
.next-steps {
  margin-bottom: 1.5rem;
}

.info-detalles h4,
.next-steps h4 {
  color: var(--primary);
  margin-bottom: 1rem;
}

.info-detalles ul,
.next-steps ol {
  padding-left: 1.5rem;
  color: var(--text);
}

.info-detalles li,
.next-steps li {
  margin-bottom: 0.5rem;
  line-height: 1.5;
}

.info-detalles i {
  color: var(--secondary);
  margin-right: 0.5rem;
  width: 20px;
}

.modal-footer {
  padding: 1.5rem 2rem;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: center;
  gap: 1rem;
}

@media (max-width: 1024px) {
  .info-grid,
  .detalles-grid,
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .hero-campamento h1 {
    font-size: 2.5rem;
  }
  
  .hero-actions {
    flex-direction: column;
  }
  
  .hero-actions .btn {
    width: 100%;
    justify-content: center;
  }
  
  .section-header {
    flex-direction: column;
    text-align: center;
  }
  
  .actividad {
    grid-template-columns: 1fr;
  }
  
  .actividad-hora {
    width: 100px;
  }
  
  .modal-footer {
    flex-direction: column;
  }
  
  .modal-footer .btn {
    width: 100%;
    justify-content: center;
  }
  
  .codigo {
    font-size: 2.5rem;
  }
}
</style>