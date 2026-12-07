import React, { useState, useEffect } from 'react';
import DeveloperProfile from '../DeveloperProfile';
import cristianFoto from '../../img/cristian_sin_fondo.png';
import './CristianApartado.css';

export const cristianData = {
  id: "cristian",
  iniciales: "CT",
  nombre: "Cristian Camilo Trujillo Llanos",
  rol: "Desarrollador Full Stack Junior · Laravel / Backend",
  foto: cristianFoto,
  bio: "Desarrollador Full Stack Junior enfocado en Backend con Laravel y PHP. Experiencia construyendo páginas web completas, paneles administrativos, bases de datos y apps en Flutter.",
  github: "https://github.com/ctrujillollanos668-svg",
  linkedin: "https://linkedin.com",
  perfil: {
    ubicacion: "Neiva, Huila (CO)",
    disponibilidad: "Disponible · Backend Laravel / Full Stack Jr",
    resumen:
      "Tecnólogo en formación en Análisis y Desarrollo de Software (SENA, Centro de Formación Agroindustrial, Huila) con formación complementaria en Ciberseguridad y Redes (Cisco Networking Academy / MinTIC). Enfocado en el desarrollo Backend con Laravel y soluciones Full Stack completas.",
    sobreMi:
      "He participado en la creación completa de páginas y aplicaciones: desde el levantamiento de requisitos, diagramación UML y modelado de bases de datos hasta el desarrollo backend, paneles administrativos con roles y dashboards analíticos, así como aplicaciones móviles en Flutter. Busco oportunidades como Desarrollador Backend Laravel o Full Stack Junior.",
    habilidades: [
      "Laravel",
      "PHP",
      "MySQL",
      "React",
      "Node.js / Express",
      "MongoDB",
      "Tailwind CSS",
      "Flutter / Dart",
      "Python / Django",
      "UML & DBML"
    ],
    enfoque: [
      "Desarrollo integral de páginas web y aplicaciones, conectando backend, base de datos e interfaz.",
      "Modelado de bases de datos relacionales (DBML, MySQL, migraciones en Laravel) y NoSQL (MongoDB).",
      "Construcción de paneles administrativos con roles, CRUDs, calendarios y gráficos con Chart.js.",
      "Análisis de requisitos, diagramas UML y buenas prácticas con base en ciberseguridad y redes."
    ],
    aportes: []
  }
};

const TERMINAL_COMMANDS = {
  whoami: [
    { key: "nombre:", val: "Cristian Camilo Trujillo Llanos" },
    { key: "rol:", val: "Desarrollador Full Stack Junior · Backend Laravel" },
    { key: "formación:", val: "Tecnología en Análisis y Desarrollo de Software (SENA, Huila · 2027)" },
    { key: "extra:", val: "Ciberseguridad y Redes — Cisco Networking Academy / MinTIC" },
    { key: "objetivo:", val: "Oportunidades como Backend Laravel o Full Stack Junior" }
  ],
  stack: [
    { key: "backend:", val: "Laravel, PHP, MySQL, Node.js/Express, MongoDB, Django, Python, Java" },
    { key: "frontend:", val: "HTML/CSS/JS, Tailwind CSS, React, Alpine.js, Blade, Chart.js" },
    { key: "móvil:", val: "Flutter / Dart" },
    { key: "diseño/sec:", val: "UML, DBML (dbdiagram.io, draw.io), APIs, NoSQL, Kali Linux" }
  ],
  proyectos: [
    { key: "01 PowerNet:", val: "E-commerce Laravel · 19 migraciones SQL, 19 tablas DBML, partials Blade y UML" },
    { key: "02 Sistema SST:", val: "Centro La Angostura · Panel admin CRUD, calendario, Chart.js y roles" },
    { key: "03 App Barbería:", val: "App móvil en Flutter/Dart · Roles cliente/admin y agendamiento de citas" }
  ],
  contacto: [
    { key: "whatsapp:", val: "+57 311 794 4193" },
    { key: "correo:", val: "ctrujillollanos668@gmail.com" },
    { key: "github:", val: "https://github.com/ctrujillollanos668-svg" },
    { key: "ubicación:", val: "Neiva, Huila, Colombia" }
  ]
};

const CRISTIAN_PROJECTS = [
  {
    proyecto: "PowerNet",
    rolEnProyecto: "Full Stack Laravel · BD & Requisitos",
    descripcion:
      "E-commerce en Laravel para productos eléctricos con migraciones generadas desde SQL, panel administrativo modular y modelado completo en DBML y UML.",
    detalles: [
      "Corrección de bugs en vistas Blade y organización del layout administrativo mediante partials reutilizables.",
      "Generación de 19 migraciones en Laravel a partir de un archivo SQL existente.",
      "Levantamiento de requisitos funcionales y modelado de base de datos relacional (19 tablas en DBML) junto con diagramas UML."
    ],
    tags: ["Laravel", "PHP", "Blade", "MySQL", "DBML", "UML"],
    demoUrl: "https://powernet-laravel.wasmer.app/",
    repoUrl: "https://github.com/ctrujillollanos668-svg?tab=repositories"
  },
  {
    proyecto: "Sistema SST — Centro La Angostura",
    rolEnProyecto: "Panel Admin & Diagramación UML",
    descripcion:
      "Sistema web de Seguridad y Salud en el Trabajo con control por roles, módulos de capacitación, incidentes, indicadores y solicitudes de acceso.",
    detalles: [
      "Implementación del panel administrativo completo con operaciones CRUD y control por roles.",
      "Integración de calendario operativo y dashboard visual de indicadores con Chart.js.",
      "Elaboración de diagramas de actividades UML para documentar los flujos de capacitación, reportes y aprobaciones."
    ],
    tags: ["Laravel", "MySQL", "Chart.js", "CRUD", "Roles", "UML"],
    demoUrl: "",
    repoUrl: "https://github.com/ctrujillollanos668-svg?tab=repositories"
  },
  {
    proyecto: "App de Barbería",
    rolEnProyecto: "Desarrollo Móvil · Flutter / Dart",
    descripcion:
      "Aplicación móvil multiplataforma con roles diferenciados de cliente y administrador enfocada en el agendamiento y control de citas.",
    detalles: [
      "Flujo de usuario para clientes orientado a consultar horarios y agendar citas de forma sencilla.",
      "Panel de rol administrador para gestionar reservas y control de agenda.",
      "Construida con Flutter y Dart buscando fluidez e interfaz clara en dispositivos móviles."
    ],
    tags: ["Flutter", "Dart", "Roles", "Agendamiento"],
    demoUrl: "",
    repoUrl: "https://github.com/ctrujillollanos668-svg?tab=repositories"
  }
];

const CRISTIAN_CAPABILITIES = [
  {
    num: "01",
    title: "E-commerce & Paneles Laravel",
    desc: "Desarrollo en PHP/Laravel con vistas Blade modulares, partials, migraciones limpias y mantenimiento de código."
  },
  {
    num: "02",
    title: "Sistemas de Gestión con Roles",
    desc: "Plataformas administrativas con permisos por usuario, CRUDs completos, calendarios y dashboards con Chart.js."
  },
  {
    num: "03",
    title: "Bases de Datos & Modelado UML",
    desc: "Diseño relacional (MySQL, DBML) y NoSQL (MongoDB), migraciones desde SQL y diagramación técnica clara."
  },
  {
    num: "04",
    title: "Apps Móviles & Interfaces Web",
    desc: "Aplicaciones en Flutter/Dart con gestión de citas y frontends modernos con React, Tailwind CSS y Alpine.js."
  }
];

const CRISTIAN_EDUCATION = [
  {
    badge: "En curso · Finaliza en 2027",
    title: "Tecnología en Análisis y Desarrollo de Software",
    place: "SENA — Centro de Formación Agroindustrial, Huila (Etapa lectiva)"
  },
  {
    badge: "Formación complementaria",
    title: "Ciberseguridad y Redes (Ciberseguridad 360)",
    place: "Cisco Networking Academy / MinTIC"
  }
];

const CRISTIAN_CERTIFICATES = [
  "Desarrollo Web con PHP",
  "Diseño de Páginas Web con PHP y MySQL",
  "Implementación de Soluciones de IA",
  "Inglés"
];

const TECH_CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "otros", label: "Móvil & Otros" }
];

const CRISTIAN_TECH_STACK = [
  { name: "Laravel & PHP", category: "backend", catLabel: "Backend", note: "Migraciones, Blade, partials, rutas y paneles admin." },
  { name: "MySQL", category: "backend", catLabel: "Backend", note: "Esquemas relacionales, consultas y normalización." },
  { name: "Node.js / Express", category: "backend", catLabel: "Backend", note: "Servicios backend y construcción de APIs." },
  { name: "MongoDB", category: "backend", catLabel: "Backend", note: "Modelado y gestión de bases de datos NoSQL." },
  { name: "Python & Django", category: "backend", catLabel: "Backend", note: "Desarrollo backend y lógica de servidor." },
  { name: "Java", category: "backend", catLabel: "Backend", note: "Programación orientada a objetos y lógica backend." },
  { name: "HTML / CSS / JavaScript", category: "frontend", catLabel: "Frontend", note: "Maquetación, estilos responsivos e interactividad." },
  { name: "Tailwind CSS", category: "frontend", catLabel: "Frontend", note: "Diseño rápido de interfaces modernas y responsivas." },
  { name: "React", category: "frontend", catLabel: "Frontend", note: "Componentes reutilizables e interfaces dinámicas." },
  { name: "Alpine.js & Blade", category: "frontend", catLabel: "Frontend", note: "Interactividad ligera y plantillas modulares en Laravel." },
  { name: "Chart.js", category: "frontend", catLabel: "Frontend", note: "Dashboards e indicadores visuales interactivos." },
  { name: "Flutter / Dart", category: "otros", catLabel: "Móvil", note: "Aplicaciones móviles multiplataforma con roles y citas." },
  { name: "APIs & Bases NoSQL", category: "otros", catLabel: "Arquitectura", note: "Integración de servicios y persistencia flexible." },
  { name: "UML & Modelado BD", category: "otros", catLabel: "Diseño", note: "Diagramas y esquemas en dbdiagram.io (DBML) y draw.io." },
  { name: "Kali Linux", category: "otros", catLabel: "Seguridad", note: "Prácticas de ciberseguridad y fundamentos de redes." }
];

const CristianApartado = (props) => {
  const [activeCategory, setActiveCategory] = useState("todos");
  const [activeCommand, setActiveCommand] = useState("whoami");
  const [commandInput, setCommandInput] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedField, setCopiedField] = useState("");

  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const filteredTech =
    activeCategory === "todos"
      ? CRISTIAN_TECH_STACK
      : CRISTIAN_TECH_STACK.filter((item) => item.category === activeCategory);

  const runCommand = (cmd) => {
    const clean = cmd.trim().toLowerCase();
    if (!clean) return;
    if (clean === "help") {
      setActiveCommand("help");
      setCustomMessage("Comandos disponibles: whoami, stack, proyectos, contacto");
      return;
    }
    if (TERMINAL_COMMANDS[clean]) {
      setActiveCommand(clean);
      setCustomMessage("");
    } else {
      setActiveCommand(clean);
      setCustomMessage(`Comando "${clean}" no reconocido. Prueba: whoami, stack, proyectos, contacto`);
    }
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    runCommand(commandInput);
    setCommandInput("");
  };

  const handleCopy = (e, field, text) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField((prev) => (prev === field ? "" : prev));
    }, 1800);
  };

  const currentLines = TERMINAL_COMMANDS[activeCommand] || [];

  return (
    <div className="cristian-profile-scope">
      <DeveloperProfile miembro={cristianData} {...props}>
        {/* 02 / Terminal Interactiva */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">02 / Terminal interactiva</h2>
          </div>

          <div className="cristian-terminal-window">
            <div className="cristian-terminal-bar">
              <div className="cristian-terminal-dots">
                <span className="cristian-dot cristian-dot-red" />
                <span className="cristian-dot cristian-dot-yellow" />
                <span className="cristian-dot cristian-dot-green" />
                <span className="cristian-terminal-title">cristian@huila:~</span>
              </div>

              <div className="cristian-terminal-cmds">
                {Object.keys(TERMINAL_COMMANDS).map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    className={`cristian-cmd-chip ${activeCommand === cmd ? 'active' : ''}`}
                    onClick={() => runCommand(cmd)}
                  >
                    $ {cmd}
                  </button>
                ))}
              </div>
            </div>

            <div className="cristian-terminal-body">
              <div className="cristian-terminal-prompt-line">
                cristian@huila:~$ <span>{activeCommand}</span>
              </div>

              {customMessage ? (
                <p style={{ marginBottom: '12px', color: '#fbbf24' }}>{customMessage}</p>
              ) : (
                <ul className="cristian-terminal-output">
                  {currentLines.map((line) => (
                    <li key={line.key}>
                      <span className="cristian-terminal-key">{line.key}</span> {line.val}
                    </li>
                  ))}
                </ul>
              )}

              <form onSubmit={handleTerminalSubmit} className="cristian-terminal-input-form">
                <span className="cristian-terminal-prefix">cristian@huila:~$</span>
                <input
                  type="text"
                  className="cristian-terminal-input"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  placeholder="Escribe un comando (whoami, stack, proyectos, contacto) y presiona Enter..."
                  aria-label="Comando de terminal"
                />
              </form>
            </div>
          </div>
        </article>

        {/* 03 / Proyectos Destacados con Modal */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">03 / Proyectos destacados</h2>
          </div>

          <div className="cristian-projects-grid">
            {CRISTIAN_PROJECTS.map((item) => (
              <div key={item.proyecto} className="cristian-project-card">
                <span className="cristian-project-role">{item.rolEnProyecto}</span>
                <h3 className="cristian-project-title">{item.proyecto}</h3>
                <p className="cristian-project-desc">{item.descripcion}</p>
                <div className="cristian-project-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="cristian-project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="cristian-project-actions">
                  <button
                    type="button"
                    className="cristian-project-detail-btn"
                    onClick={() => setSelectedProject(item)}
                  >
                    Ver detalles →
                  </button>
                  {item.demoUrl ? (
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cristian-project-link"
                      style={{ color: '#34d399' }}
                    >
                      En vivo ↗
                    </a>
                  ) : (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cristian-project-link"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* 04 / Qué Puedo Construir */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">04 / Qué puedo construir</h2>
          </div>

          <div className="cristian-build-grid">
            {CRISTIAN_CAPABILITIES.map((cap) => (
              <div key={cap.num} className="cristian-build-card">
                <span className="cristian-build-num">{`${cap.num} //`}</span>
                <h3 className="cristian-build-title">{cap.title}</h3>
                <p className="cristian-build-desc">{cap.desc}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 05 / Formación y Certificaciones */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">05 / Formación y certificaciones</h2>
          </div>

          <div className="cristian-edu-grid">
            {CRISTIAN_EDUCATION.map((edu) => (
              <div key={edu.title} className="cristian-edu-card">
                <span className="cristian-edu-badge">{edu.badge}</span>
                <h3 className="cristian-edu-title">{edu.title}</h3>
                <p className="cristian-edu-place">{edu.place}</p>
              </div>
            ))}
          </div>

          <div className="cristian-certs-box">
            <span className="cristian-certs-label">{"// Certificados"}</span>
            <div className="cristian-certs-list">
              {CRISTIAN_CERTIFICATES.map((cert) => (
                <span key={cert} className="cristian-cert-pill">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* 06 / Stack Tecnológico */}
        <article className="dev-panel dev-panel-wide">
          <div className="cristian-panel-top">
            <div className="dev-panel-header">
              <span className="dev-panel-accent">{"//"}</span>
              <h2 className="dev-panel-title">06 / Stack tecnológico</h2>
            </div>

            <div className="cristian-filter-tabs" role="tablist" aria-label="Filtrar tecnologías">
              {TECH_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`cristian-filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="cristian-tech-grid">
            {filteredTech.map((tech) => (
              <div key={tech.name} className="cristian-tech-card">
                <div className="cristian-tech-top">
                  <span className="cristian-tech-name">{tech.name}</span>
                  <span className="cristian-tech-cat">{tech.catLabel}</span>
                </div>
                <p className="cristian-tech-note">{tech.note}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 07 / Contacto Directo + Botón Copiar + CV */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">07 / Contacto directo y CV</h2>
          </div>

          <div className="cristian-contact-grid">
            <a
              href="https://wa.me/573117944193?text=Hola%20Cristian%2C%20vi%20tu%20perfil%20y%20me%20gustar%C3%ADa%20contactarte"
              target="_blank"
              rel="noopener noreferrer"
              className="cristian-contact-card cristian-contact-card-wa"
            >
              <div className="cristian-contact-head">
                <span className="cristian-contact-label">WhatsApp</span>
              </div>
              <span className="cristian-contact-value">Escribir por WhatsApp →</span>
            </a>

            <a
              href="mailto:ctrujillollanos668@gmail.com"
              className="cristian-contact-card"
            >
              <div className="cristian-contact-head">
                <span className="cristian-contact-label">Correo</span>
                <button
                  type="button"
                  className={`cristian-copy-btn ${copiedField === 'email' ? 'copied' : ''}`}
                  onClick={(e) => handleCopy(e, 'email', 'ctrujillollanos668@gmail.com')}
                >
                  {copiedField === 'email' ? '¡Copiado! ✓' : 'Copiar'}
                </button>
              </div>
              <span className="cristian-contact-value">ctrujillollanos668@gmail.com</span>
            </a>

            <a
              href="tel:+573117944193"
              className="cristian-contact-card"
            >
              <div className="cristian-contact-head">
                <span className="cristian-contact-label">Teléfono</span>
                <button
                  type="button"
                  className={`cristian-copy-btn ${copiedField === 'phone' ? 'copied' : ''}`}
                  onClick={(e) => handleCopy(e, 'phone', '+57 311 794 4193')}
                >
                  {copiedField === 'phone' ? '¡Copiado! ✓' : 'Copiar'}
                </button>
              </div>
              <span className="cristian-contact-value">+57 311 794 4193</span>
            </a>

            <a
              href="https://github.com/ctrujillollanos668-svg"
              target="_blank"
              rel="noopener noreferrer"
              className="cristian-contact-card"
            >
              <div className="cristian-contact-head">
                <span className="cristian-contact-label">GitHub</span>
              </div>
              <span className="cristian-contact-value">ctrujillollanos668-svg ↗</span>
            </a>
          </div>

          <div className="cristian-cv-bar">
            <div className="cristian-cv-info">
              <span className="cristian-cv-title">Hoja de Vida (CV)</span>
              <span className="cristian-cv-sub">
                Disponible para oportunidades como Desarrollador Backend Laravel o Full Stack Junior.
              </span>
            </div>
            <a
              href="/CV_Cristian_Trujillo.pdf"
              download="CV_Cristian_Camilo_Trujillo_Llanos.pdf"
              className="cristian-cv-btn"
            >
              Descargar CV (PDF) ↓
            </a>
          </div>
        </article>
      </DeveloperProfile>

      {/* Modal de Detalle de Proyecto */}
      {selectedProject && (
        <div
          className="cristian-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.proyecto}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="cristian-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cristian-modal-top">
              <div>
                <span className="cristian-project-role">{selectedProject.rolEnProyecto}</span>
                <h3 className="cristian-project-title" style={{ fontSize: '1.3rem', marginTop: '4px' }}>
                  {selectedProject.proyecto}
                </h3>
              </div>
              <button
                type="button"
                className="cristian-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar detalle"
              >
                ✕
              </button>
            </div>

            <p className="cristian-project-desc">{selectedProject.descripcion}</p>

            <div>
              <div className="cristian-modal-subtitle">{"// Lo que construí"}</div>
              <ul className="cristian-modal-list">
                {selectedProject.detalles.map((punto, idx) => (
                  <li key={idx}>{punto}</li>
                ))}
              </ul>
            </div>

            <div className="cristian-project-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="cristian-project-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="cristian-modal-live-box">
              <div className="cristian-modal-subtitle">{"// Ver proyecto real"}</div>
              <div className="cristian-modal-live-actions">
                {selectedProject.demoUrl ? (
                  <>
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cristian-cv-btn"
                    >
                      Abrir proyecto en vivo ↗
                    </a>
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cristian-modal-repo-btn"
                    >
                      Ver código en GitHub ↗
                    </a>
                  </>
                ) : (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cristian-cv-btn"
                  >
                    Ver código en GitHub ↗
                  </a>
                )}
              </div>
            </div>

            <div className="cristian-modal-footer">
              <span className="cristian-modal-hint">
                {selectedProject.demoUrl
                  ? "Proyecto desplegado en la nube y listo para explorar."
                  : "Código disponible en GitHub."}
              </span>
              <button
                type="button"
                className="cristian-filter-btn"
                onClick={() => setSelectedProject(null)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CristianApartado;
