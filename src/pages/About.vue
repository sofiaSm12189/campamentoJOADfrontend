<template>
  <div class="about">
    <!-- Hero About -->
    <section class="hero-about">
      <div class="container">
        <div class="hero-about-content">
          <h1>Acerca de JOAD</h1>
          <p class="hero-subtitle">Fe en Jesús a través de la Palabra de Dios, la Comunión y la Oración</p>
        </div>
      </div>
    </section>

    <!-- Nuestra Misión -->
    <section class="mision-section">
      <div class="container">
        <h2 class="text-center mb-4">Nuestra Misión</h2>
        <div class="mision-grid">
          <div class="mision-card">
            <div class="mision-icon">
              <i class="fas fa-heart"></i>
            </div>
            <h3>Cultivar Comunidad</h3>
            <p>Crear una comunidad amorosa dedicada a la camaradería y la responsabilidad mutua.</p>
          </div>
          <div class="mision-card">
            <div class="mision-icon">
              <i class="fas fa-book-bible"></i>
            </div>
            <h3>Enseñar la Palabra</h3>
            <p>Enseñar, capacitar y guiarnos unos a otros para comprender y manejar mejor la Palabra de Dios.</p>
          </div>
          <div class="mision-card">
            <div class="mision-icon">
              <i class="fas fa-globe-americas"></i>
            </div>
            <h3>Mentalidad Misionera</h3>
            <p>Tener una mentalidad misionera; buscando compartir el evangelio con Kansas City y el mundo entero.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Nuestra Iglesia -->
    <section class="iglesia-section">
      <div class="container">
        <div class="iglesia-content">
          <div class="iglesia-text">
            <h2>Nuestra Iglesia</h2>
            <p><strong>C&YA se reúne los domingos a las 10:45 a.m. en The Meyer - 3925 Main Street, Kansas City, MO 64111</strong></p>
            <p>C&YA es el ministerio para universitarios y jóvenes adultos del Templo Bautista de Midtown. Somos solo una pequeña parte de un grupo diverso de creyentes que buscan con todo el corazón a Dios y su misión.</p>
            <div class="info-box">
              <h4><i class="fas fa-church"></i> Templo Bautista de Midtown</h4>
              <p>Una comunidad de fe comprometida con el discipulado y la expansión del Reino de Dios.</p>
            </div>
          </div>
          <div class="iglesia-image">
            <div class="image-placeholder">
              <i class="fas fa-church"></i>
              <span>Imagen de la iglesia</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Nuestro Pastor -->
    <section class="pastor-section">
      <div class="container">
        <h2 class="text-center mb-4">Nuestro Pastor de C&YA</h2>
        <div class="pastor-content">
          <div class="pastor-image">
            <div class="image-placeholder">
              <i class="fas fa-user"></i>
              <span>Pastor Brandon Briscoe</span>
            </div>
          </div>
          <div class="pastor-text">
            <h3>Brandon Briscoe</h3>
            <p>Lleva más de 15 años en el ministerio, sirviendo y enseñando a jóvenes. Él y su esposa, Eva, participaron en la fundación del Templo Bautista Midtown con la visión de que la Palabra de Dios se infundiera en los corazones de los jóvenes.</p>
            <p>Su esposa y sus tres hijos viven en Waldo y sienten un profundo amor por la gente de Kansas City.</p>
            <div class="pastor-social">
              <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
              <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
              <a href="#" class="social-link"><i class="fas fa-podcast"></i></a>
              <a href="#" class="social-link"><i class="fas fa-cross"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Nuestras Creencias -->
    <section class="creencias-section">
      <div class="container">
        <h2 class="text-center mb-4">Nuestras Creencias</h2>
        <div class="creencias-content">
          <p>Consulte nuestra declaración de fe para obtener una breve introducción a algunas de nuestras doctrinas fundamentales.</p>
          <div class="creencias-grid">
            <div class="creencia-card">
              <h4><i class="fas fa-bible"></i> La Biblia</h4>
              <p>Creemos que la Biblia es la Palabra de Dios, inspirada e infalible.</p>
            </div>
            <div class="creencia-card">
              <h4><i class="fas fa-cross"></i> Jesucristo</h4>
              <p>Creemos en Jesucristo como único Salvador, nacido de virgen, crucificado y resucitado.</p>
            </div>
            <div class="creencia-card">
              <h4><i class="fas fa-dove"></i> Espíritu Santo</h4>
              <p>Creemos en el Espíritu Santo que convence de pecado y capacita para el servicio.</p>
            </div>
            <div class="creencia-card">
              <h4><i class="fas fa-church"></i> La Iglesia</h4>
              <p>Creemos en la iglesia como cuerpo de Cristo, llamada a hacer discípulos.</p>
            </div>
          </div>
          <div class="text-center mt-4">
            <a href="#" class="btn btn-primary">
              <i class="fas fa-file-alt"></i> Declaración de Fe Completa
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Lógica de la página Acerca
</script>

<style scoped>
.about {
  padding-top: 2rem;
}

.hero-about {
  background: linear-gradient(135deg, var(--primary), var(--dark));
  color: white;
  padding: 6rem 0;
  text-align: center;
  border-radius: 0 0 2rem 2rem;
  margin-bottom: 4rem;
}

.hero-about h1 {
  color: white;
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.5rem;
  opacity: 0.9;
}

.mision-section {
  padding: 5rem 0;
}

.mision-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.mision-card {
  text-align: center;
  padding: 2rem;
}

.mision-icon {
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

.iglesia-section {
  padding: 5rem 0;
  background: var(--light);
}

.iglesia-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.iglesia-text h2 {
  margin-bottom: 1.5rem;
}

.info-box {
  background: white;
  padding: 1.5rem;
  border-radius: 1rem;
  margin-top: 2rem;
  border-left: 4px solid var(--secondary);
}

.info-box h4 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--primary);
}

.info-box i {
  color: var(--secondary);
}

.iglesia-image,
.pastor-image {
  aspect-ratio: 1;
  border-radius: 1rem;
  overflow: hidden;
}

.image-placeholder {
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

.image-placeholder span {
  font-size: 1rem;
  margin-top: 0.5rem;
}

.pastor-section {
  padding: 5rem 0;
}

.pastor-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4rem;
  align-items: center;
  max-width: 1000px;
  margin: 0 auto;
}

.pastor-text h3 {
  color: var(--primary);
  margin-bottom: 1rem;
}

.pastor-social {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.pastor-social .social-link {
  width: 45px;
  height: 45px;
  background: var(--light);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  transition: all 0.3s;
}

.pastor-social .social-link:hover {
  background: var(--secondary);
  color: white;
  transform: translateY(-3px);
}

.creencias-section {
  padding: 5rem 0;
  background: var(--light);
}

.creencias-content {
  max-width: 800px;
  margin: 0 auto;
}

.creencias-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin: 3rem 0;
}

.creencia-card {
  background: white;
  padding: 1.5rem;
  border-radius: 1rem;
  border-left: 4px solid var(--accent);
}

.creencia-card h4 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.creencia-card i {
  color: var(--accent);
}

@media (max-width: 768px) {
  .mision-grid,
  .iglesia-content,
  .pastor-content,
  .creencias-grid {
    grid-template-columns: 1fr;
  }
  
  .hero-about h1 {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.25rem;
  }
}
</style>