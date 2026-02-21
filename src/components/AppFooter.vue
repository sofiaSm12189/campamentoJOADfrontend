<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <!-- Columna 1: Logo e info -->
        <div class="footer-column">
          <div class="footer-logo">JOAD</div>
          <p class="footer-description">
            Ministerio juvenil del Templo Bautista de Midtown.
            Transformando vidas a través de la fe en Jesucristo.
          </p>
          <div class="social-links">
            <a href="#" class="social-link"><i class="fab fa-facebook"></i></a>
            <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
            <a href="#" class="social-link"><i class="fab fa-youtube"></i></a>
            <a href="#" class="social-link"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>

        <!-- Columna 2: Enlaces rápidos -->
        <div class="footer-column">
          <h4>Enlaces Rápidos</h4>
          <ul class="footer-links">
            <li><router-link to="/">Inicio</router-link></li>
            <li><router-link to="/acerca">Acerca de Nosotros</router-link></li>
            <li><router-link to="/eventos">Eventos</router-link></li>
            <li><router-link to="/galeria">Galería</router-link></li>
            <li><router-link to="/campamento">Campamento 2026</router-link></li>
          </ul>
        </div>

        <!-- Columna 3: Contacto -->
        <div class="footer-column">
          <h4>Contacto</h4>
          <div class="contact-info">
            <p><i class="fas fa-map-marker-alt"></i> 3925 Main Street, Kansas City, MO 64111</p>
            <p><i class="fas fa-phone"></i> (816) 555-0123</p>
            <p><i class="fas fa-envelope"></i> info@joad.iglesiadelnorte.com</p>
            <p><i class="fas fa-clock"></i> Domingos 10:45 AM</p>
          </div>
        </div>

        <!-- Columna 4: Campamento -->
        <div class="footer-column">
          <h4>Campamento 2026</h4>
          <p>15-20 de Julio, 2026</p>
          <router-link to="/campamento" class="btn btn-secondary mt-2">
            ¡Inscríbete Ahora!
          </router-link>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 JOAD Ministerio Juvenil. Todos los derechos reservados.</p>
        <p>Desarrollado por Templo Bautista de Midtown</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Componente de pie de página
</script>

<style scoped>
.footer {
  background: var(--dark);
  color: white;
  padding: 4rem 0 2rem;
  margin-top: auto;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 3rem;
  margin-bottom: 3rem;
}

.footer-column h4 {
  color: white;
  margin-bottom: 1.5rem;
  font-size: 1.25rem;
}

.footer-logo {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--accent);
  margin-bottom: 1rem;
}

.footer-description {
  color: var(--gray-300);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  color: white;
  transition: all 0.3s;
}

.social-link:hover {
  background: var(--secondary);
  transform: translateY(-3px);
}

.footer-links {
  list-style: none;
}

.footer-links li {
  margin-bottom: 0.75rem;
}

.footer-links a {
  color: var(--gray-300);
  transition: color 0.3s;
}

.footer-links a:hover {
  color: var(--accent);
}

.contact-info p {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  color: var(--gray-300);
}

.contact-info i {
  color: var(--accent);
  width: 20px;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 2rem;
  text-align: center;
  color: var(--gray-400);
  font-size: 0.875rem;
}

.footer-bottom p {
  margin-bottom: 0.5rem;
}

@media (max-width: 1024px) {
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
  
  .footer {
    padding: 3rem 0 1.5rem;
  }
}
</style>