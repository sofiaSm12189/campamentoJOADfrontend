<template>
  <nav class="navbar">
    <div class="container">
      <div class="nav-content">
        <!-- Logo -->
        <div class="logo">
          <span class="logo-text">JOAD</span>
          <span class="logo-subtitle">Ministerio Juvenil</span>
        </div>

        <!-- Menú Desktop -->
        <div class="nav-menu">
          <router-link to="/" class="nav-link">Inicio</router-link>
          <router-link to="/acerca" class="nav-link">Acerca</router-link>
          <router-link to="/eventos" class="nav-link">Eventos</router-link>
          <router-link to="/galeria" class="nav-link">Galería</router-link>
          <router-link to="/campamento" class="nav-link">Campamento 2026</router-link>
          <router-link to="/admin" class="nav-link admin-link" v-if="isAdmin">
            <i class="fas fa-lock"></i> Admin
          </router-link>
        </div>

        <!-- Botón móvil -->
        <button class="mobile-toggle" @click="toggleMobileMenu">
          <i class="fas fa-bars"></i>
        </button>
      </div>

      <!-- Menú Móvil -->
      <div v-if="mobileOpen" class="mobile-menu">
        <router-link to="/" class="mobile-link" @click="closeMobileMenu">Inicio</router-link>
        <router-link to="/acerca" class="mobile-link" @click="closeMobileMenu">Acerca</router-link>
        <router-link to="/eventos" class="mobile-link" @click="closeMobileMenu">Eventos</router-link>
        <router-link to="/galeria" class="mobile-link" @click="closeMobileMenu">Galería</router-link>
        <router-link to="/campamento" class="mobile-link" @click="closeMobileMenu">Campamento 2026</router-link>
        <router-link to="/admin" class="mobile-link admin-link" v-if="isAdmin" @click="closeMobileMenu">
          <i class="fas fa-lock"></i> Admin
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const mobileOpen = ref(false)

// En producción, esto vendría del store de autenticación
const isAdmin = computed(() => {
  return localStorage.getItem('adminToken') !== null
})

const toggleMobileMenu = () => {
  mobileOpen.value = !mobileOpen.value
}

const closeMobileMenu = () => {
  mobileOpen.value = false
}
</script>

<style scoped>
.navbar {
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
  padding: 1rem 0;
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.logo-text {
  font-size: 2rem;
  font-weight: 800;
  color: var(--primary);
  line-height: 1;
}

.logo-subtitle {
  font-size: 0.75rem;
  color: var(--secondary);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.nav-menu {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  color: var(--dark);
  font-weight: 500;
  position: relative;
  padding: 0.5rem 0;
}

.nav-link:hover {
  color: var(--secondary);
}

.nav-link.router-link-active {
  color: var(--secondary);
}

.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--secondary);
  border-radius: 1px;
}

.admin-link {
  background: var(--primary);
  color: white !important;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
}

.admin-link:hover {
  background: var(--secondary);
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--primary);
  cursor: pointer;
}

.mobile-menu {
  display: none;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
  padding: 1rem;
  background: var(--light);
  border-radius: 0.5rem;
}

.mobile-link {
  color: var(--dark);
  font-weight: 500;
  padding: 0.75rem;
  border-radius: 0.5rem;
}

.mobile-link:hover {
  background: white;
  color: var(--secondary);
}

@media (max-width: 768px) {
  .nav-menu {
    display: none;
  }
  
  .mobile-toggle {
    display: block;
  }
  
  .mobile-menu {
    display: flex;
  }
}
</style>