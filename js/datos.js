/* ============================================================
   DATOS DEL CURRÍCULUM — edita solo este archivo para cambiar contenido
   ============================================================ */

/* 1) CONTACTO
   Deja un campo vacío ("") y ese enlace NO se mostrará.
   - telefono: escríbelo con lada y sin espacios. Ejemplo: "+522221234567"
   - whatsapp: mismo número sin el "+" ni espacios. Ejemplo: "522221234567"
   - linkedin: la URL completa de tu perfil. */
var CONTACTO = {
  correo:   "zerotatomic@gmail.com",
  telefono: "+5216297452",   // AGREGAR: tu número nuevo, ej. "+522221234567"
  whatsapp: "5216297452",   // AGREGAR: mismo número sin "+", ej. "522221234567"
  github:   "https://github.com/zerot-atomic",
  linkedin: ""    // AGREGAR: ej. "https://www.linkedin.com/in/tu-usuario"
};

/* 2) PROYECTOS
   t: título · m: tipo · c: categorías (backend, ia, movil, web, juegos, datos, devops)
   s: tecnologías · p: viñetas · ft:1 = tarjeta destacada
   l: enlace al repositorio (opcional). Para agregar uno, añade al final del proyecto:  ,l:"https://github.com/zerot-atomic/NOMBRE-DEL-REPO"
   Para mostrar un segundo enlace (demo, itch.io, dashboard) usa:  ,l2:"https://..." ,l2t:"Ver demo" */
var PROYECTOS=[
{t:"Cortana, asistente personal de inteligencia artificial",m:"Personal",c:["ia","backend"],ft:1,s:["Python","APIs de modelos de lenguaje","SQLite","ChromaDB"],p:["Asistente basado en modelos de lenguaje con memoria persistente en SQLite y síntesis de voz.","Recuperación semántica con ChromaDB (117 vectores migrados).","Pruebas de validación de memoria: 100 % en las métricas evaluadas sobre 25 consultas."]},
{t:"MXGuide, guía turística de México",m:"Personal",c:["backend","movil"],s:["Flutter","NestJS","PostgreSQL","PostGIS","Prisma","Render"],p:["App móvil de lugares emblemáticos con contenido curado.","Diseñé el backend: lugares cercanos con PostGIS, JWT, imágenes en la nube y despliegue en Render."]},
{t:"OPTIMA, sistema de gestión de proyectos",m:"Equipo de 4 co-propietarios",c:["backend","web"],s:["Django REST Framework","PostgreSQL","Vue.js","Vuetify"],p:["Aplicación web con API en Django REST Framework e interfaz en Vue/Vuetify.","Refactoricé el servicio de dashboard y lo integré a producción con reversión documentada.","Elaboré tres modelos de contrato de licenciamiento del software."]},
{t:"La Cosecha del Color, videojuego de terror",m:"Académico",c:["juegos"],s:["Godot","GDScript"],p:["Desarrollo, depuración y pruebas de funcionalidades.","Gestión de versiones y publicación de versiones de acceso anticipado."]},
{t:"TaskManager, fases DevOps con GitHub",m:"Académico, en equipo",c:["devops","backend"],s:["NestJS","TypeORM","SQLite","Vitest","GitHub Actions","Render","UptimeRobot"],p:["API con pruebas automatizadas, CI/CD en GitHub Actions, despliegue en Render y monitoreo en UptimeRobot.","Documentación del ciclo DevOps y de la organización del equipo."],l:"https://github.com/zerot-atomic/TaskManagerDevOps"},
{t:"Análisis de datos COVID-19",m:"Académico",c:["datos"],s:["Python","Weka","Google Colab","Looker Studio","CRISP-DM"],p:["Cerca de 499 mil registros: clasificación en Weka (J48, RandomTree, Naive Bayes) y agrupamiento en Colab (K-Means, Agglomerative, DBSCAN).","Dashboard en Looker Studio y compendio formal de resultados."]},
{t:"Control de Gastos, aplicación web progresiva",m:"Académico",c:["web"],s:["Node.js","Express","EJS","SQLite"],p:["PWA para que estudiantes controlen sus gastos, con documentación técnica del producto."]},
{t:"Backend de e-commerce",m:"Personal",c:["backend"],s:["NestJS","TypeORM","JWT"],p:["API con módulos de usuarios, direcciones y autenticación JWT con guards de roles."]},
{t:"Apps Android: Wear OS y Android TV",m:"Académico",c:["movil"],s:["Kotlin","Jetpack Compose"],p:["App para smartwatch (música, salud, calculadora) y app para Android TV con navegación por control remoto."]}
];
/* 3) CATEGORÍAS DEL FILTRO */
var CAT={todos:"Todos",backend:"Backend",ia:"IA",movil:"Móvil",web:"Web",juegos:"Juegos",datos:"Datos",devops:"DevOps"};

/* 4) HABILIDADES */
var HABILIDADES=[
["Lenguajes",["Python","TypeScript / Node.js","C#","Kotlin","Dart","GDScript"]],
["Backend y datos",["NestJS","Django / DRF","PostgreSQL (PostGIS)","SQLite","ChromaDB","Prisma","TypeORM","API REST","JWT"]],
["Inteligencia artificial",["APIs de modelos de lenguaje","Memoria persistente","Recuperación semántica","Bases de datos vectoriales","Síntesis de voz"]],
["Apps, juegos y datos",["Flutter","Android (Jetpack Compose)","Vue.js","PWA","Godot","Unity","Weka","Google Colab","Looker Studio"]],
["DevOps y herramientas",["Git y GitHub","GitHub Actions (CI/CD)","Vitest","Render","Linux","Figma"]],
["Gestión de proyectos",["Metodologías ágiles (fundamentos)","Planificación","Seguimiento de tareas","Documentación técnica","Gestión de entregables"]],
["Habilidades blandas",["Aprendizaje autónomo","Adaptación tecnológica","Pensamiento analítico","Resolución de problemas","Investigación técnica","Trabajo colaborativo","Orientación a resultados"]],
["Idiomas",["Español (nativo)","Inglés (intermedio)","Portugués (intermedio)"]]
];
