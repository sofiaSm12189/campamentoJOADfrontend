<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1>Campamento JOAD 2026</h1>
          <p class="hero-subtitle">Una experiencia transformadora de fe, amistad y crecimiento espiritual</p>
          <div class="hero-actions">
            <router-link to="/campamento" class="btn btn-primary">
              <i class="fas fa-calendar-check"></i> Inscríbete Ahora
            </router-link>
            <a href="#info" class="btn btn-outline">
              <i class="fas fa-info-circle"></i> Más Información
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Información Rápida -->
    <section id="info" class="info-section">
      <div class="container">
        <h2 class="text-center mb-4">¿Por qué el Campamento JOAD?</h2>
        <div class="grid grid-3">
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-cross"></i>
            </div>
            <h3>Crecimiento Espiritual</h3>
            <p>Estudios bíblicos profundos y tiempos de adoración que transformarán tu relación con Dios.</p>
          </div>
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-users"></i>
            </div>
            <h3>Comunidad</h3>
            <p>Conoce a otros jóvenes creyentes y forma amistades que durarán toda la vida.</p>
          </div>
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-campground"></i>
            </div>
            <h3>Aventura</h3>
            <p>Actividades al aire libre, deportes y diversión en un ambiente seguro y cristiano.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Countdown -->
    <section class="countdown-section">
      <div class="container">
        <h2 class="text-center mb-4">El campamento comienza en:</h2>
        <div class="countdown">
          <div class="countdown-item">
            <span class="countdown-number">{{ days }}</span>
            <span class="countdown-label">Días</span>
          </div>
          <div class="countdown-item">
            <span class="countdown-number">{{ hours }}</span>
            <span class="countdown-label">Horas</span>
          </div>
          <div class="countdown-item">
            <span class="countdown-number">{{ minutes }}</span>
            <span class="countdown-label">Minutos</span>
          </div>
          <div class="countdown-item">
            <span class="countdown-number">{{ seconds }}</span>
            <span class="countdown-label">Segundos</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Galería Previa -->
    <section class="gallery-preview">
      <div class="container">
        <div class="section-header">
          <h2>Momentos Inolvidables</h2>
          <router-link to="/galeria" class="btn btn-secondary">
            Ver Galería Completa <i class="fas fa-arrow-right"></i>
          </router-link>
        </div>
        <div class="gallery-grid">
          <!-- Imágenes de ejemplo -->
          <div class="gallery-item" v-for="i in 6" :key="i">
            <div class="gallery-image-placeholder">
              <i class="fas fa-image"></i>
              <span>Imagen {{ i }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Final -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>¿Listo para una experiencia que cambiará tu vida?</h2>
          <p>Únete a nosotros en el Campamento JOAD 2026. Cupos limitados a 100 participantes.</p>
          <router-link to="/campamento" class="btn btn-primary btn-large">
            <i class="fas fa-user-plus"></i> Reserva tu Lugar
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const targetDate = new Date('July 15, 2026 09:00:00').getTime()
const days = ref(0)
const hours = ref(0)
const minutes = ref(0)
const seconds = ref(0)

let interval

const updateCountdown = () => {
  const now = new Date().getTime()
  const distance = targetDate - now

  if (distance < 0) {
    days.value = 0
    hours.value = 0
    minutes.value = 0
    seconds.value = 0
    clearInterval(interval)
    return
  }

  days.value = Math.floor(distance / (1000 * 60 * 60 * 24))
  hours.value = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  minutes.value = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
  seconds.value = Math.floor((distance % (1000 * 60)) / 1000)
}

onMounted(() => {
  updateCountdown()
  interval = setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>

<style scoped>
.home {
  padding-top: 1rem;
}

.hero {
  background: linear-gradient(135deg, rgba(26, 54, 93, 0.9) 0%, rgba(229, 62, 62, 0.8) 100%),
              url('/src/assets/hero-bg.jpg');
  background-size: cover;
  background-position: center;
  color: white;
  padding: 8rem 0;
  text-align: center;
  border-radius: 0 0 2rem 2rem;
  margin-bottom: 4rem;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero h1 {
  color: white;
  font-size: 4rem;
  margin-bottom: 1.5rem;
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
  padding: 1rem 3rem;
  font-size: 1.125rem;
}

.info-section {
  padding: 5rem 0;
  background: var(--light);
}

.info-card {
  text-align: center;
  padding: 2rem;
}

.info-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  color: white;
  font-size: 2rem;
}

.countdown-section {
  padding: 5rem 0;
  background: var(--dark);
  color: white;
}

.countdown-section h2 {
  color: white;
}

.countdown {
  display: flex;
  justify-content: center;
  gap: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.countdown-item {
  text-align: center;
  flex: 1;
}

.countdown-number {
  display: block;
  font-size: 4rem;
  font-weight: 800;
  color: var(--accent);
  line-height: 1;
}

.countdown-label {
  font-size: 1.125rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 0.5rem;
  display: block;
}

.gallery-preview {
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

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.gallery-item {
  aspect-ratio: 1;
  border-radius: 1rem;
  overflow: hidden;
}

.gallery-image-placeholder {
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

.gallery-image-placeholder span {
  font-size: 1rem;
  margin-top: 0.5rem;
}

.cta-section {
  padding: 6rem 0;
  background: linear-gradient(135deg, var(--primary), var(--dark));
  color: white;
  text-align: center;
}

.cta-section h2 {
  color: white;
  margin-bottom: 1.5rem;
}

.cta-section p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 768px) {
  .hero {
    padding: 4rem 0;
  }
  
  .hero h1 {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.25rem;
  }
  
  .countdown {
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .countdown-item {
    flex: 0 0 calc(50% - 1rem);
  }
  
  .countdown-number {
    font-size: 3rem;
  }
  
  .section-header {
    flex-direction: column;
    text-align: center;
  }
}
</style>