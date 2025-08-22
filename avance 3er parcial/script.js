let scene, camera, renderer, cube;

function initTour() {
  const container = document.getElementById('tour-container');
  const canvas = document.getElementById('tour-canvas');

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x181c2f);

  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);

  const geometry = new THREE.BoxGeometry(2, 2, 2);
  const texture = new THREE.TextureLoader().load('https://images.unsplash.com/photo-1509062520-3a5f7644f4e9?auto=format&fit=crop&w=500&q=80');
  const material = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.5, metalness: 0.2 });
  cube = new THREE.Mesh(geometry, material);
  scene.add(cube);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const pointLight = new THREE.PointLight(0xffffff, 1, 100);
  pointLight.position.set(5, 5, 5);
  scene.add(pointLight);

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  animate();
}

function animate() {
  requestAnimationFrame(animate);
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  cube.scale.set(1 + 0.1 * Math.sin(Date.now() * 0.001), 1 + 0.1 * Math.sin(Date.now() * 0.001), 1);
  cube.position.y = Math.sin(Date.now() * 0.001) * 0.5;
  renderer.render(scene, camera);
}

function toggleTour() {
  const container = document.getElementById('tour-container');
  if (container.style.display === 'none') {
    container.style.display = 'block';
    initTour();
  } else {
    container.style.display = 'none';
    renderer.dispose();
  }
}

// JavaScript para el modal de cursos
const modal = document.getElementById('course-modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const closeBtn = document.getElementsByClassName('close')[0];

// Contenido actualizado para cada curso
const courseData = {
  sastreria: {
    title: 'Sastrería Ocupacional (Nivel Técnico Medio)',
    description: 'Carrera de Sastrería Ocupacional, Nivel Técnico Medio, 1er Semestre. Modalidad: Presencial. Duración: 1 semestre. Horarios: Mañana (8:00-12:00), Tarde (14:00-18:00), Noche (18:00-22:00). Beneficios: Técnicas de corte y confección, diseño de prendas, uso de máquinas de coser, patronaje, control de calidad, prácticas en talleres. Requisitos: Fotocopia de CI, Certificado de nacimiento, 2 fotos 3x3 fondo azul. ¡Inscríbete ahora para dominar el arte de la sastrería!'
  },
  electricidad: {
    title: 'Electricidad e Instalaciones',
    description: 'Curso completo sobre instalaciones eléctricas residenciales e industriales. Duración: 8 meses. Temas: Circuitos eléctricos, normativas de seguridad, domótica básica. Requisitos: Conocimientos básicos de matemáticas. ¡Prepárate para un oficio en demanda!'
  },
  electronica: {
    title: 'Electrónica (Nivel Técnico Medio)',
    description: 'Carrera de Electrónica, Nivel Técnico Medio. Duración: 4 semestres (2 años de estudio). Modalidad: Presencial. Horarios: 19:00 a 21:30. Requisitos: Fotocopia de Carnet de Identidad, Fotocopia de Certificado de Nacimiento. Lugar: Dist. Siglo XX, Campamento 6 "A", Detrás del Colegio Siglo XX. Objetivo: Desarrollar talentos, capacidades y conocimientos en gestión técnica media. Primer Semestre (Técnico Básico): Dibujo Técnico, Instrumento de Medida I-II, Electrónica Analógica, Electrónica Digital. Segundo Semestre (Técnico Auxiliar): Electrónica Analógica II, Sistema Electrónico Digital, Sistemas Electrónicos de Recepción de Audio I-II. Tercer Semestre: Análisis de Circuito I-II, Sistemas Electrónicos Acústico, Sistema Electrónicos de Amplificación, Sistemas Electrónicos de Video I-II, Sistemas Electrónicos de Recepción de Video I-II. Cuarto Semestre (Técnico Medio): Arduino, Mantenimiento Técnico de Sistema Electrónicos, Robótica, Arquitectura y Mantenimiento de Proyectos. ¡Explora el mundo de la electrónica con nosotros!'
  },
  gastronomia: {
    title: 'Gastronomía y Alimentación',
    description: 'Aprende técnicas culinarias, higiene alimentaria y gestión de restaurantes. Duración: 5 meses. Temas: Cocina boliviana e internacional, repostería y nutrición. Requisitos: Pasión por la cocina. ¡Conviértete en un chef profesional!'
  },
  mecanica: {
    title: 'Mecánica Automotriz',
    description: 'Curso práctico sobre diagnóstico y reparación de vehículos. Duración: 9 meses. Incluye motores, sistemas de frenos y electrónica automotriz. Requisitos: Ninguno. ¡Especialízate en un sector en crecimiento!'
  },
  primaria: {
    title: 'Educación Humanística Primaria',
    description: 'Aprendizajes elementales del 1ro. a 6to. con enfoque humanístico. Inscribe a tu hijo en la educación de calidad. Requisitos: Certificado de nacimiento, fotocopia de CI, etc. Horarios flexibles.'
  },
  secundaria: {
    title: 'Educación Humanística Secundaria',
    description: 'Aprendizajes aplicados y complementarios del 1ro. a 3ro. Tres horarios a elegir: Mañana, Tarde, Noche. A partir de los 18 años para adultos. Temas prácticos y formativos para el desarrollo integral.'
  }
};

// Evento para abrir el modal
document.querySelectorAll('.info-btn').forEach(button => {
  button.addEventListener('click', () => {
    const course = button.getAttribute('data-course');
    if (courseData[course]) {
      modalTitle.textContent = courseData[course].title;
      modalDescription.textContent = courseData[course].description;
      modal.style.display = 'block';
    }
  });
});

// Cerrar el modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Cerrar si se hace clic fuera del modal
window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});