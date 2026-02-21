<template>
  <div class="events">
    <!-- Hero Events -->
    <section class="hero-events">
      <div class="container">
        <div class="hero-events-content">
          <h1>Eventos</h1>
          <p class="hero-subtitle">Estudios bíblicos, servicios, reuniones y más</p>
        </div>
      </div>
    </section>

    <!-- Introducción -->
    <section class="intro-section">
      <div class="container">
        <div class="intro-content">
          <h2 class="text-center mb-4">Comunidad en Acción</h2>
          <p class="text-center intro-text">
            Ya sea estudiando la Palabra de Dios o conviviendo, a nuestra iglesia le encanta pasar tiempo juntos. 
            Cada evento es una oportunidad para crecer en la fe y construir relaciones significativas.
          </p>
        </div>
      </div>
    </section>

    <!-- Eventos Destacados -->
    <section class="featured-events">
      <div class="container">
        <h2 class="section-title">Próximos Eventos</h2>
        
        <!-- Evento 1 -->
        <div class="event-card featured">
          <div class="event-date">
            <div class="date-day">31</div>
            <div class="date-month">ENE</div>
            <div class="date-year">2026</div>
          </div>
          <div class="event-content">
            <div class="event-header">
              <span class="event-category">FIESTA</span>
              <h3>Fiesta de Bienvenida de Primavera de la FOI</h3>
            </div>
            <div class="event-details">
              <p><i class="fas fa-clock"></i> 5:00 p.m. – 8:00 p.m.</p>
              <p><i class="fas fa-map-marker-alt"></i> Estacionamiento MBT</p>
            </div>
            <div class="event-description">
              <p>Vivir en el extranjero puede ser abrumador. FOI organiza una fiesta para invitarte a nuestra comunidad. 
              ¡Queremos conocerte y presentarte a tu familia y amigos mientras disfrutamos de una deliciosa comida y nos divertimos!</p>
            </div>
            <div class="event-actions">
              <button class="btn btn-primary">
                <i class="fas fa-check-circle"></i> Confirmar Asistencia
              </button>
              <button class="btn btn-outline">
                <i class="fas fa-hands-helping"></i> Registrarse para Servir
              </button>
              <button class="btn btn-secondary">
                <i class="fas fa-external-link-alt"></i> Ver Evento
              </button>
            </div>
          </div>
        </div>

        <!-- Evento 2 -->
        <div class="event-card">
          <div class="event-date">
            <div class="date-day">07</div>
            <div class="date-month">FEB</div>
            <div class="date-year">2026</div>
          </div>
          <div class="event-content">
            <div class="event-header">
              <span class="event-category">CLASE</span>
              <h3>El Costo del Discipulado</h3>
            </div>
            <div class="event-details">
              <p><i class="fas fa-clock"></i> 9:00 AM – 1:00 p.m.</p>
              <p><i class="fas fa-map-marker-alt"></i> Edificio Meyer</p>
            </div>
            <div class="event-description">
              <p>Esta clase te enseñará todo lo que necesitas saber sobre el discipulado bíblico. 
              Si te interesa dar el siguiente paso en tu camino con Jesucristo, únete a nosotros! 
              La clase se reúne en la planta baja del edificio Meyer. Se incluye almuerzo.</p>
            </div>
            <div class="event-actions">
              <button class="btn btn-primary">
                <i class="fas fa-user-plus"></i> Inscribirse
              </button>
              <button class="btn btn-outline">
                <i class="fas fa-info-circle"></i> Más Información
              </button>
            </div>
          </div>
        </div>

        <!-- Evento 3 - Campamento -->
        <div class="event-card campamento">
          <div class="event-date">
            <div class="date-day">15-20</div>
            <div class="date-month">JUL</div>
            <div class="date-year">2026</div>
          </div>
          <div class="event-content">
            <div class="event-header">
              <span class="event-category">CAMPAMENTO</span>
              <h3>Campamento JOAD 2026</h3>
            </div>
            <div class="event-details">
              <p><i class="fas fa-calendar"></i> 15-20 de Julio, 2026</p>
              <p><i class="fas fa-map-marker-alt"></i> Campamento Monte de los Olivos</p>
              <p><i class="fas fa-user-friends"></i> 100 cupos disponibles</p>
            </div>
            <div class="event-description">
              <p>Nuestro evento principal del año! Una semana completa de crecimiento espiritual, 
              comunidad, actividades al aire libre y encuentro con Dios. Incluye alojamiento, 
              alimentación, materiales y transporte.</p>
            </div>
            <div class="event-actions">
              <router-link to="/campamento" class="btn btn-primary">
                <i class="fas fa-campground"></i> Inscríbete al Campamento
              </router-link>
              <a href="#" class="btn btn-outline">
                <i class="fas fa-download"></i> Descargar Cronograma
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Eventos Mensuales -->
    <section class="monthly-events">
      <div class="container">
        <h2 class="section-title">Calendario de Eventos</h2>
        <div class="calendar">
          <div class="calendar-header">
            <button class="btn-calendar"><i class="fas fa-chevron-left"></i></button>
            <h3>Febrero 2026</h3>
            <button class="btn-calendar"><i class="fas fa-chevron-right"></i></button>
          </div>
          <div class="calendar-grid">
            <div class="calendar-day" v-for="day in calendarDays" :key="day.date">
              <div class="day-header" :class="{ 'current-day': day.isToday }">
                {{ day.date }}
              </div>
              <div class="day-events">
                <div v-for="event in day.events" :key="event.id" class="day-event">
                  <span class="event-time">{{ event.time }}</span>
                  <span class="event-title">{{ event.title }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Eventos Recurrentes -->
    <section class="recurring-events">
      <div class="container">
        <h2 class="section-title">Eventos Semanales</h2>
        <div class="recurring-grid">
          <div class="recurring-card">
            <div class="recurring-icon">
              <i class="fas fa-church"></i>
            </div>
            <h3>Culto Dominical</h3>
            <p><strong>Domingos 10:45 AM</strong></p>
            <p>Edificio Meyer</p>
            <p>Adoración, predicación y comunión</p>
          </div>
          <div class="recurring-card">
            <div class="recurring-icon">
              <i class="fas fa-book-bible"></i>
            </div>
            <h3>Estudio Bíblico</h3>
            <p><strong>Miércoles 7:00 PM</strong></p>
            <p>Sala de Jóvenes</p>
            <p>Estudio profundo de la Palabra</p>
          </div>
          <div class="recurring-card">
            <div class="recurring-icon">
              <i class="fas fa-pray"></i>
            </div>
            <h3>Grupo de Oración</h3>
            <p><strong>Viernes 6:00 PM</strong></p>
            <p>Capilla Principal</p>
            <p>Tiempo de oración e intercesión</p>
          </div>
          <div class="recurring-card">
            <div class="recurring-icon">
              <i class="fas fa-users"></i>
            </div>
            <h3>Reunión de Jóvenes</h3>
            <p><strong>Sábados 5:00 PM</strong></p>
            <p>Salón Multiusos</p>
            <p>Comunidad, juegos y enseñanza</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Datos de ejemplo para el calendario
const calendarDays = ref([
  { date: '1', events: [{ time: '7PM', title: 'Estudio Bíblico' }] },
  { date: '2', events: [] },
  { date: '3', events: [] },
  { date: '4', events: [{ time: '6PM', title: 'Grupo de Oración' }] },
  { date: '5', events: [] },
  { date: '6', events: [] },
  { date: '7', events: [
    { time: '9AM', title: 'Costo del Discipulado' },
    { time: '5PM', title: 'Reunión Jóvenes' }
  ] },
  { date: '8', events: [{ time: '10:45AM', title: 'Culto Dominical' }] },
  // ... más días
])
</script>

<style scoped>
.events {
  padding-top: 2rem;
}

.hero-events {
  background: linear-gradient(135deg, var(--secondary), var(--accent));
  color: white;
  padding: 6rem 0;
  text-align: center;
  border-radius: 0 0 2rem 2rem;
  margin-bottom: 4rem;
}

.hero-events h1 {
  color: white;
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.5rem;
  opacity: 0.9;
}

.intro-section {
  padding: 4rem 0;
}

.intro-text {
  font-size: 1.25rem;
  max-width: 800px;
  margin: 0 auto;
  color: var(--text);
}

.section-title {
  text-align: center;
  margin-bottom: 3rem;
  color: var(--primary);
  font-size: 2.5rem;
}

.featured-events {
  padding: 4rem 0;
  background: var(--light);
}

.event-card {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 2rem;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2rem;
  align-items: start;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid var(--border);
  transition: transform 0.3s, box-shadow 0.3s;
}

.event-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 25px rgba(0, 0, 0, 0.1);
}

.event-card.featured {
  border: 2px solid var(--secondary);
}

.event-card.campamento {
  border: 2px solid var(--accent);
}

.event-date {
  background: var(--primary);
  color: white;
  padding: 1rem;
  border-radius: 0.75rem;
  text-align: center;
  min-width: 90px;
}

.date-day {
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1;
}

.date-month {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0.25rem 0;
}

.date-year {
  font-size: 1rem;
  opacity: 0.8;
}

.event-category {
  display: inline-block;
  background: var(--secondary);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.event-content h3 {
  color: var(--primary);
  margin-bottom: 1rem;
}

.event-details {
  display: flex;
  gap: 2rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.event-details p {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text);
}

.event-details i {
  color: var(--secondary);
}

.event-description {
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.event-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.monthly-events {
  padding: 4rem 0;
}

.calendar {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.btn-calendar {
  background: var(--light);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--primary);
  transition: all 0.3s;
}

.btn-calendar:hover {
  background: var(--primary);
  color: white;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.5rem;
}

.calendar-day {
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  min-height: 100px;
  padding: 0.5rem;
}

.day-header {
  text-align: center;
  font-weight: 600;
  margin-bottom: 0.5rem;
  padding: 0.25rem;
  border-radius: 0.25rem;
}

.day-header.current-day {
  background: var(--secondary);
  color: white;
}

.day-event {
  background: var(--light);
  padding: 0.25rem 0.5rem;
  margin-bottom: 0.25rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
}

.event-time {
  font-weight: 600;
  color: var(--secondary);
  margin-right: 0.5rem;
}

.recurring-events {
  padding: 4rem 0;
  background: var(--light);
}

.recurring-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.recurring-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;
}

.recurring-card:hover {
  transform: translateY(-5px);
}

.recurring-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  color: white;
  font-size: 1.75rem;
}

.recurring-card h3 {
  color: var(--primary);
  margin-bottom: 1rem;
}

.recurring-card p {
  margin-bottom: 0.5rem;
  color: var(--text);
}

@media (max-width: 1024px) {
  .recurring-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-events h1 {
    font-size: 2.5rem;
  }
  
  .event-card {
    grid-template-columns: 1fr;
  }
  
  .calendar-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .recurring-grid {
    grid-template-columns: 1fr;
  }
  
  .event-actions {
    flex-direction: column;
  }
  
  .event-actions .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>