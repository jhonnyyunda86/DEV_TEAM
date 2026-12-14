import { jhonnyData } from '../componentes/Jhonny/JhonnyApartado';
import { darwinData } from '../componentes/Darwin/DarwinApartado';
import { cristianData } from '../componentes/Cristian/CristianApartado';
import { enmanuelData } from '../componentes/Emanuel/EmanuelApartado';

export const portfolioData = {
  general: {
    nombreEquipo: "DevTeam",
    ubicacion: "Bogotá, Colombia",
    heroTag: "// equipo de desarrollo de software · Neiva - Huila, Colombia",
    heroTitle: "Construimos software que tu negocio sí va a usar.",
    heroSubtitle:
      "Aplicaciones web, sistemas de gestión y APIs a la medida. Desde el análisis de requisitos hasta el despliegue, con documentación clara en cada paso.",
    terminalStack: [
      "PHP · Laravel · Python · Django",
      "MySQL · PostgreSQL · REST APIs",
      "UML · SRS · historias de usuario"
    ],
    footerCopy: "hecho con café y código en Bogotá",
    year: "2026"
  },

  servicios: [
    {
      id: "web",
      icon: "monitor",
      titulo: "Aplicaciones web",
      descripcion:
        "Sitios y plataformas responsivas: reservas, catálogos, portales internos."
    },
    {
      id: "gestion",
      icon: "database",
      titulo: "Sistemas de gestión",
      descripcion:
        "Inventarios, gestión documental y CRUDs con roles y reportes."
    },
    {
      id: "backend",
      icon: "code",
      titulo: "APIs y backend",
      descripcion:
        "Servicios REST seguros para conectar tus apps y tus datos."
    },
    {
      id: "analisis",
      icon: "document",
      titulo: "Análisis y diseño",
      descripcion:
        "Requisitos (SRS), diagramas UML, wireframes y modelado de bases de datos."
    }
  ],

  categoriasProyectos: [
    { id: "todos", label: "Todos" },
    { id: "web", label: "Web" },
    { id: "gestion", label: "Gestión" },
    { id: "movil", label: "Móvil" },
    { id: "apis", label: "APIs" }
  ],

  proyectos: [
    {
      id: "sigmap-aqua",
      titulo: "SIGMAP-AQUA",
      autor: "Jhonny Yunda",
      categoria: "gestion",
      subcategoria: "apis",
      coverAccent: "linear-gradient(140deg, #0b1e36 0%, #0d3254 55%, #071324 100%)",
      coverLabel: "SIGMAP · AQUA v2.0",
      coverCode: "Route::prefix('sigmap-aqua')->group(() => {\n  Route::get('/lecturas', [AquaController::class, 'index']);\n  Route::post('/alertas', [MonitorController::class, 'store']);\n});",
      descripcion:
        "Sistema integral de gestión y monitoreo para acueducto y recursos hídricos: control de usuarios, lecturas, facturación y reportes en tiempo real.",
      tags: ["Laravel", "PHP", "MySQL", "REST API"],
      detalles: {
        problema:
          "El control de lecturas de consumo, tarifas y reportes de redes hídricas se llevaba de forma manual, dificultando el seguimiento y la detección oportuna de novedades.",
        solucion:
          "Plataforma web y API REST robusta con gestión de suscriptores, registro de consumos, generación automática de reportes, roles de operación y panel de monitoreo centralizado.",
        stackCompleto: ["PHP 8+", "Laravel", "MySQL", "REST APIs", "JavaScript", "Chart.js"]
      }
    },
    {
      id: "la-tribu",
      titulo: "La Tribu",
      autor: "Jhonny Yunda",
      categoria: "web",
      subcategoria: "gestion",
      coverAccent: "linear-gradient(140deg, #171535 0%, #242058 55%, #0a0f1f 100%)",
      coverLabel: "LA TRIBU · WEB",
      coverCode: "export async function syncTribuHub(req) {\n  const feed = await TribuService.getActiveFeed();\n  return Response.json({ status: 'ok', items: feed });\n}",
      descripcion:
        "Plataforma web moderna para la gestión y experiencia digital de La Tribu, integrando catálogo interactivo, administración de contenidos y panel operativo.",
      tags: ["React", "Laravel", "MySQL", "Full Stack"],
      detalles: {
        problema:
          "Se requería una presencia web sólida y administrable que centralizara la comunidad, servicios y operaciones sin depender de procesos dispersos.",
        solucion:
          "Desarrollo de aplicación web responsiva conectada a backend estructurado con autenticación por roles, gestión dinámica de módulos y experiencia optimizada para escritorio y móvil.",
        stackCompleto: ["React", "Laravel", "PHP 8+", "MySQL", "CSS Modular", "REST API"]
      }
    },
    {
      id: "movil-la-tribu",
      titulo: "Móvil La Tribu",
      autor: "Jhonny Yunda",
      categoria: "movil",
      subcategoria: "apis",
      coverAccent: "linear-gradient(140deg, #0b242c 0%, #0f3b46 55%, #07131e 100%)",
      coverLabel: "MÓVIL · LA TRIBU",
      coverCode: "Future<void> syncUserSession() async {\n  final res = await api.get('/v1/tribu/profile');\n  state.update(TribuUser.fromJson(res.data));\n}",
      descripcion:
        "Aplicación móvil complementaria al ecosistema de La Tribu, conectada vía API REST para ofrecer acceso rápido, notificaciones y gestión en movimiento.",
      tags: ["Móvil", "REST API", "Sync", "UX"],
      detalles: {
        problema:
          "Los usuarios necesitaban interactuar con los servicios de La Tribu directamente desde sus teléfonos con sincronización inmediata con la plataforma web.",
        solucion:
          "App móvil ágil integrada con la misma arquitectura backend y autenticación segura por tokens, brindando navegación fluida y sincronización en tiempo real.",
        stackCompleto: ["Flutter / React Native", "REST API", "Laravel Sanctum", "MySQL", "Push Notifications"]
      }
    },
    {
      id: "powernet",
      titulo: "PowerNet",
      autor: "Cristian Trujillo",
      categoria: "web",
      subcategoria: "gestion",
      coverAccent: "linear-gradient(140deg, #0d1d34 0%, #143054 55%, #081020 100%)",
      coverLabel: "POWERNET · LARAVEL",
      coverCode: "$ php artisan migrate --seed\nTable productos_electricos { id bigint [pk], precio decimal }\n// 19 migraciones SQL · Partials Blade · DBML",
      descripcion:
        "E-commerce en Laravel para productos eléctricos con 19 migraciones generadas desde SQL, panel administrativo modular y modelado completo en DBML y UML.",
      tags: ["Laravel", "PHP", "Blade", "MySQL", "DBML"],
      detalles: {
        problema:
          "Se necesitaba estructurar una tienda virtual de productos eléctricos con base de datos consistente, vistas mantenibles y documentación técnica clara.",
        solucion:
          "Corrección de vistas Blade, organización del panel administrativo con partials reutilizables, generación de 19 migraciones desde SQL y modelado completo de 19 tablas en DBML y UML.",
        stackCompleto: ["Laravel", "PHP", "Blade", "MySQL", "DBML", "UML"]
      }
    },
    {
      id: "sistema-sst",
      titulo: "Sistema SST — Centro La Angostura",
      autor: "Cristian Trujillo",
      categoria: "gestion",
      subcategoria: "web",
      coverAccent: "linear-gradient(140deg, #0c2224 0%, #113c3a 55%, #07131a 100%)",
      coverLabel: "SISTEMA SST · ADMIN",
      coverCode: "SELECT r.nombre, COUNT(i.id) AS total\nFROM reportes_sst i JOIN roles r ON r.id = i.rol_id\nWHERE i.estado = 'activo' GROUP BY r.nombre;",
      descripcion:
        "Sistema web de Seguridad y Salud en el Trabajo con control por roles, módulos de capacitación, incidentes, calendario operativo y dashboard con Chart.js.",
      tags: ["Laravel", "MySQL", "Chart.js", "Roles"],
      detalles: {
        problema:
          "El seguimiento de capacitaciones, reportes de incidentes e indicadores de SST requería trazabilidad por roles y visualización rápida de métricas.",
        solucion:
          "Implementación del panel administrativo completo con operaciones CRUD, control por roles, calendario operativo, gráficos en Chart.js y diagramas de actividades UML.",
        stackCompleto: ["Laravel", "MySQL", "Chart.js", "CRUD", "Control por Roles", "UML"]
      }
    },
    {
      id: "app-barberia",
      titulo: "App de Barbería",
      autor: "Cristian Trujillo",
      categoria: "movil",
      subcategoria: "apis",
      coverAccent: "linear-gradient(140deg, #1f172b 0%, #34214a 55%, #0b0e1b 100%)",
      coverLabel: "BARBERÍA · FLUTTER",
      coverCode: "class BarberiaApp extends StatelessWidget {\n  Future<void> agendarCita(DateTime fecha) async =>\n    api.book(fecha, role: UserRole.client);\n}",
      descripcion:
        "Aplicación móvil multiplataforma en Flutter y Dart con roles diferenciados de cliente y administrador enfocada en el agendamiento y control de citas.",
      tags: ["Flutter", "Dart", "Roles", "Citas"],
      detalles: {
        problema:
          "La gestión manual de citas por mensajes generaba cruces de horarios y dificultaba el control diario de la agenda para los barberos.",
        solucion:
          "Aplicación móvil fluida con flujo de cliente para consultar horarios y reservar citas, junto a un panel de administrador para gestionar reservas y agenda.",
        stackCompleto: ["Flutter", "Dart", "Gestión de Roles", "Agendamiento de Citas"]
      }
    }
  ],

  equipoDescripcion:
    "Somos un equipo multidisciplinario de desarrolladores en Neiva, Huila, enfocados en construir soluciones web, móviles y backend sólidas, escalables y bien documentadas.",

  miembros: [
    jhonnyData,
    darwinData,
    cristianData,
    enmanuelData
  ],

  proceso: [
    {
      paso: "Paso 1",
      titulo: "Escuchamos",
      descripcion: "Reunión inicial y levantamiento de requisitos."
    },
    {
      paso: "Paso 2",
      titulo: "Diseñamos",
      descripcion: "Wireframes, diagramas y modelo de datos para tu aprobación."
    },
    {
      paso: "Paso 3",
      titulo: "Desarrollamos",
      descripcion: "Entregas por etapas para que veas avances reales."
    },
    {
      paso: "Paso 4",
      titulo: "Entregamos",
      descripcion: "Despliegue, manual de usuario y soporte inicial."
    }
  ],

  contacto: {
    titulo: "¿Tienes una idea?",
    subtitulo: "Cuéntanos.",
    tiempoRespuesta: "Respondemos en menos de 48 horas con una propuesta inicial.",
    email: "[CORREO DEL EQUIPO]",
    whatsapp: "[WHATSAPP]",
    github: "github.com/[USUARIO]"
  }
};
