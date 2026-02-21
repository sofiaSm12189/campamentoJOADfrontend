<template>
  <div class="gallery">
    <!-- Hero Gallery -->
    <section class="hero-gallery">
      <div class="container">
        <div class="hero-gallery-content">
          <h1>Galería JOAD</h1>
          <p class="hero-subtitle">Momentos inolvidables, amistades eternas</p>
        </div>
      </div>
    </section>

    <!-- Filtros -->
    <section class="filters-section">
      <div class="container">
        <div class="filters">
          <button 
            v-for="filter in filters" 
            :key="filter.id"
            :class="['filter-btn', { active: activeFilter === filter.id }]"
            @click="setFilter(filter.id)"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- Galería Grid -->
    <section class="gallery-grid-section">
      <div class="container">
        <div class="gallery-grid">
          <div 
            v-for="(photo, index) in filteredPhotos" 
            :key="index"
            class="gallery-item"
            @click="openLightbox(index)"
          >
            <div class="photo-container">
              <div class="photo-placeholder">
                <i class="fas fa-image"></i>
                <span>{{ photo.title }}</span>
              </div>
              <div class="photo-overlay">
                <div class="photo-info">
                  <h4>{{ photo.title }}</h4>
                  <p>{{ photo.category }}</p>
                  <p class="photo-date">{{ photo.date }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Paginación -->
        <div class="pagination" v-if="totalPages > 1">
          <button 
            class="pagination-btn"
            :disabled="currentPage === 1"
            @click="prevPage"
          >
            <i class="fas fa-chevron-left"></i>
          </button>
          
          <button 
            v-for="page in visiblePages" 
            :key="page"
            :class="['pagination-btn', { active: currentPage === page }]"
            @click="goToPage(page)"
          >
            {{ page }}
          </button>
          
          <button 
            class="pagination-btn"
            :disabled="currentPage === totalPages"
            @click="nextPage"
          >
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div v-if="showLightbox" class="lightbox" @click="closeLightbox">
      <div class="lightbox-content" @click.stop>
        <button class="lightbox-close" @click="closeLightbox">
          <i class="fas fa-times"></i>
        </button>
        
        <div class="lightbox-main">
          <button class="lightbox-nav prev" @click.stop="prevPhoto">
            <i class="fas fa-chevron-left"></i>
          </button>
          
          <div class="lightbox-image">
            <div class="current-photo-placeholder">
              <i class="fas fa-image"></i>
              <span>{{ currentPhoto.title }}</span>
            </div>
          </div>
          
          <button class="lightbox-nav next" @click.stop="nextPhoto">
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
        
        <div class="lightbox-info">
          <h3>{{ currentPhoto.title }}</h3>
          <p>{{ currentPhoto.description }}</p>
          <div class="lightbox-meta">
            <span><i class="fas fa-calendar"></i> {{ currentPhoto.date }}</span>
            <span><i class="fas fa-tag"></i> {{ currentPhoto.category }}</span>
          </div>
        </div>
        
        <div class="lightbox-thumbnails">
          <div 
            v-for="(photo, index) in filteredPhotos" 
            :key="index"
            :class="['thumbnail', { active: lightboxIndex === index }]"
            @click.stop="goToPhoto(index)"
          >
            <div class="thumbnail-placeholder">
              <span>{{ index + 1 }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <section class="gallery-cta">
      <div class="container">
        <div class="cta-content">
          <h2>¿Tienes fotos del campamento?</h2>
          <p>Comparte tus momentos favoritos para que aparezcan en nuestra galería.</p>
          <button class="btn btn-primary">
            <i class="fas fa-upload"></i> Subir Fotos
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// Datos de ejemplo para la galería (16 fotos como pediste)
const photos = ref([
  { id: 1, title: 'Adoración en el Campamento', category: 'campamento', date: 'Julio 2025', description: 'Momento de adoración durante el campamento anterior' },
  { id: 2, title: 'Estudio Bíblico Grupal', category: 'estudios', date: 'Junio 2025', description: 'Estudio profundo de la Palabra de Dios' },
  { id: 3, title: 'Actividades al Aire Libre', category: 'campamento', date: 'Julio 2025', description: 'Juegos y deportes en la naturaleza' },
  { id: 4, title: 'Fiesta de Bienvenida', category: 'eventos', date: 'Enero 2025', description: 'Fiesta de bienvenida para nuevos miembros' },
  { id: 5, title: 'Servicio Dominical', category: 'iglesia', date: 'Diciembre 2024', description: 'Culto de adoración dominical' },
  { id: 6, title: 'Grupo de Oración', category: 'oracion', date: 'Noviembre 2024', description: 'Tiempo de oración e intercesión' },
  { id: 7, title: 'Campamento Nocturno', category: 'campamento', date: 'Julio 2025', description: 'Fogata y alabanza nocturna' },
  { id: 8, title: 'Bautismos', category: 'iglesia', date: 'Octubre 2024', description: 'Ceremonia de bautismo en el río' },
  { id: 9, title: 'Equipo de Servicio', category: 'servicio', date: 'Septiembre 2024', description: 'Equipo voluntario de cocina' },
  { id: 10, title: 'Conferencia Juvenil', category: 'eventos', date: 'Agosto 2024', description: 'Conferencia regional de jóvenes' },
  { id: 11, title: 'Deportes', category: 'campamento', date: 'Julio 2025', description: 'Torneo de fútbol del campamento' },
  { id: 12, title: 'Alabanza y Adoración', category: 'adoracion', date: 'Junio 2024', description: 'Equipo de alabanza en acción' },
  { id: 13, title: 'Discipulado', category: 'estudios', date: 'Mayo 2024', description: 'Sesión de discipulado uno a uno' },
  { id: 14, title: 'Servicio Comunitario', category: 'servicio', date: 'Abril 2024', description: 'Ayuda a la comunidad local' },
  { id: 15, title: 'Retiro Espiritual', category: 'oracion', date: 'Marzo 2024', description: 'Retiro de ayuno y oración' },
  { id: 16, title: 'Celebración Final', category: 'campamento', date: 'Julio 2025', description: 'Ceremonia de clausura del campamento' }
])

const filters = ref([
  { id: 'all', label: 'Todas' },
  { id: 'campamento', label: 'Campamento' },
  { id: 'iglesia', label: 'Iglesia' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'estudios', label: 'Estudios' },
  { id: 'oracion', label: 'Oración' },
  { id: 'servicio', label: 'Servicio' }
])

const activeFilter = ref('all')
const currentPage = ref(1)
const itemsPerPage = 8
const showLightbox = ref(false)
const lightboxIndex = ref(0)

// Fotos filtradas
const filteredPhotos = computed(() => {
  let filtered = photos.value
  
  if (activeFilter.value !== 'all') {
    filtered = filtered.filter(photo => photo.category === activeFilter.value)
  }
  
  // Paginación
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  
  return filtered.slice(start, end)
})

// Páginas totales
const totalPages = computed(() => {
  let filtered = photos.value
  
  if (activeFilter.value !== 'all') {
    filtered = filtered.filter(photo => photo.category === activeFilter.value)
  }
  
  return Math.ceil(filtered.length / itemsPerPage)
})

// Páginas visibles en la paginación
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

// Foto actual en el lightbox
const currentPhoto = computed(() => {
  let filtered = photos.value
  
  if (activeFilter.value !== 'all') {
    filtered = filtered.filter(photo => photo.category === activeFilter.value)
  }
  
  const start = (currentPage.value - 1) * itemsPerPage
  const actualIndex = start + lightboxIndex.value
  
  return filtered[actualIndex] || filtered[0] || {}
})

// Métodos
const setFilter = (filterId) => {
  activeFilter.value = filterId
  currentPage.value = 1
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const goToPage = (page) => {
  currentPage.value = page
}

const openLightbox = (index) => {
  lightboxIndex.value = index
  showLightbox.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  showLightbox.value = false
  document.body.style.overflow = ''
}

const prevPhoto = () => {
  let filtered = photos.value
  
  if (activeFilter.value !== 'all') {
    filtered = filtered.filter(photo => photo.category === activeFilter.value)
  }
  
  const start = (currentPage.value - 1) * itemsPerPage
  
  if (lightboxIndex.value > 0) {
    lightboxIndex.value--
  } else if (currentPage.value > 1) {
    currentPage.value--
    lightboxIndex.value = itemsPerPage - 1
  }
}

const nextPhoto = () => {
  let filtered = photos.value
  
  if (activeFilter.value !== 'all') {
    filtered = filtered.filter(photo => photo.category === activeFilter.value)
  }
  
  const start = (currentPage.value - 1) * itemsPerPage
  const totalFiltered = filtered.length
  
  if (lightboxIndex.value < itemsPerPage - 1 && start + lightboxIndex.value + 1 < totalFiltered) {
    lightboxIndex.value++
  } else if (currentPage.value < totalPages.value) {
    currentPage.value++
    lightboxIndex.value = 0
  }
}

const goToPhoto = (index) => {
  lightboxIndex.value = index
}

// Cerrar lightbox con Escape
onMounted(() => {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox()
    } else if (e.key === 'ArrowLeft') {
      prevPhoto()
    } else if (e.key === 'ArrowRight') {
      nextPhoto()
    }
  })
})
</script>

<style scoped>
.gallery {
  padding-top: 2rem;
}

.hero-gallery {
  background: linear-gradient(135deg, var(--accent), var(--primary));
  color: white;
  padding: 6rem 0;
  text-align: center;
  border-radius: 0 0 2rem 2rem;
  margin-bottom: 4rem;
}

.hero-gallery h1 {
  color: white;
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.5rem;
  opacity: 0.9;
}

.filters-section {
  padding: 2rem 0;
  background: var(--light);
}

.filters {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.75rem 1.5rem;
  background: white;
  border: 2px solid var(--border);
  border-radius: 2rem;
  font-weight: 600;
  color: var(--text);
  cursor: pointer;
  transition: all 0.3s;
}

.filter-btn:hover {
  border-color: var(--secondary);
  color: var(--secondary);
}

.filter-btn.active {
  background: var(--secondary);
  border-color: var(--secondary);
  color: white;
}

.gallery-grid-section {
  padding: 4rem 0;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.gallery-item {
  aspect-ratio: 1;
  border-radius: 1rem;
  overflow: hidden;
  cursor: pointer;
  position: relative;
}

.photo-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.photo-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
}

.photo-placeholder span {
  font-size: 1rem;
  margin-top: 0.5rem;
}

.photo-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.gallery-item:hover .photo-overlay {
  opacity: 1;
}

.photo-info {
  text-align: center;
  color: white;
  padding: 1rem;
}

.photo-info h4 {
  color: white;
  margin-bottom: 0.5rem;
}

.photo-info p {
  margin-bottom: 0.25rem;
  opacity: 0.9;
}

.photo-date {
  font-size: 0.875rem;
  opacity: 0.7;
}

.pagination {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
}

.pagination-btn {
  width: 40px;
  height: 40px;
  border: 1px solid var(--border);
  background: white;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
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

/* Lightbox */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.lightbox-content {
  width: 100%;
  max-width: 1200px;
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  position: relative;
}

.lightbox-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 40px;
  height: 40px;
  background: rgba(0, 0, 0, 0.5);
  border: none;
  border-radius: 50%;
  color: white;
  font-size: 1.25rem;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-close:hover {
  background: var(--secondary);
}

.lightbox-main {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  padding: 2rem;
  background: var(--dark);
}

.lightbox-nav {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.lightbox-nav:hover {
  background: var(--secondary);
}

.lightbox-image {
  margin: 0 2rem;
  text-align: center;
}

.current-photo-placeholder {
  width: 100%;
  max-width: 600px;
  aspect-ratio: 4/3;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  border-radius: 0.5rem;
}

.current-photo-placeholder span {
  font-size: 1.5rem;
  margin-top: 1rem;
}

.lightbox-info {
  padding: 2rem;
  border-bottom: 1px solid var(--border);
}

.lightbox-info h3 {
  color: var(--primary);
  margin-bottom: 1rem;
}

.lightbox-info p {
  color: var(--text);
  margin-bottom: 1rem;
  line-height: 1.6;
}

.lightbox-meta {
  display: flex;
  gap: 2rem;
  color: var(--text);
}

.lightbox-meta span {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.lightbox-meta i {
  color: var(--secondary);
}

.lightbox-thumbnails {
  padding: 1rem 2rem;
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
}

.thumbnail {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  border-radius: 0.5rem;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color 0.3s;
}

.thumbnail.active {
  border-color: var(--secondary);
}

.thumbnail-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
}

.gallery-cta {
  padding: 6rem 0;
  background: var(--light);
  text-align: center;
}

.cta-content h2 {
  color: var(--primary);
  margin-bottom: 1rem;
}

.cta-content p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 768px) {
  .hero-gallery h1 {
    font-size: 2.5rem;
  }
  
  .lightbox-main {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr auto;
    gap: 1rem;
  }
  
  .lightbox-nav {
    width: 40px;
    height: 40px;
  }
  
  .current-photo-placeholder {
    font-size: 2rem;
  }
  
  .current-photo-placeholder span {
    font-size: 1.25rem;
  }
  
  .lightbox-meta {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>