import React, { useState, useEffect } from 'react';
import DeveloperProfile from '../DeveloperProfile';
import AiAgentsOffice from './AiAgentsOffice';
import jhonnyFoto from '../../img/jhonny_sin_fondo.png';
import './JhonnyApartado.css';

export const jhonnyData = {
  id: "jhonny",
  iniciales: "JY",
  nombre: "Jhonny Stiven Yunda Guzman",
  rol: "Desarrollador Full Stack · Backend Laravel & IA",
  foto: jhonnyFoto,
  bio: "Desarrollador Full Stack especializado en arquitectura backend con PHP/Laravel, APIs REST, bases de datos relacionales y desarrollo de ecosistemas web y móviles potenciados con flujos de agentes IA.",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  perfil: {
    ubicacion: "Neiva, Huila (CO)",
    disponibilidad: "Disponible · Full Stack & Backend Laravel",
    resumen:
      "Tecnólogo en formación en Análisis y Desarrollo de Software (SENA, Huila) especializado en arquitectura backend con PHP/Laravel, construcción de APIs REST escalables, aplicaciones web en React y sincronización de ecosistemas móviles.",
    sobreMi:
      "He liderado y construido soluciones completas como SIGMAP-AQUA, La Tribu y Móvil La Tribu, integrando bases de datos relacionales optimizadas, paneles administrativos con roles y flujos de trabajo modernos asistidos por agentes de IA para entregar software confiable y profesional.",
    habilidades: [
      "PHP 8+",
      "Laravel",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "React",
      "Móvil & Sync",
      "Arquitectura MVC",
      "Agentes IA",
      "Git & GitHub"
    ],
    enfoque: [
      "Diseño de endpoints REST limpios, validados y documentados para aplicaciones web y móviles.",
      "Modelado de bases de datos relacionales optimizadas para sistemas de gestión y monitoreo en tiempo real.",
      "Integración de plataformas completas (web + móvil) bajo una misma arquitectura backend segura.",
      "Automatización de pruebas, despliegues y productividad mediante orquestación de agentes de IA."
    ],
    aportes: []
  }
};

const TERMINAL_COMMANDS = {
  whoami: [
    { key: "nombre:", val: "Jhonny Stiven Yunda Guzman" },
    { key: "rol:", val: "Desarrollador Full Stack · Backend PHP / Laravel & IA" },
    { key: "formación:", val: "Tecnología en Análisis y Desarrollo de Software (SENA, Huila)" },
    { key: "especialidad:", val: "APIs REST, Sistemas de Gestión, Plataformas Web y Móvil" },
    { key: "ubicación:", val: "Neiva, Huila, Colombia" }
  ],
  stack: [
    { key: "backend:", val: "PHP 8+, Laravel, REST APIs, Sanctum, Node.js, Arquitectura MVC" },
    { key: "datos:", val: "MySQL, PostgreSQL, Migraciones, Modelado Relacional" },
    { key: "frontend:", val: "React, JavaScript ES6+, HTML5, CSS3 Modular, Chart.js" },
    { key: "móvil/ia:", val: "Apps Móviles conectadas a API, Flujos Multi-Agente IA, Git" }
  ],
  proyectos: [
    { key: "01 SIGMAP-AQUA:", val: "Sistema de gestión y monitoreo de acueducto, lecturas y reportes" },
    { key: "02 La Tribu:", val: "Plataforma web full stack con panel operativo y gestión modular" },
    { key: "03 Móvil La Tribu:", val: "App móvil sincronizada en tiempo real vía API REST con La Tribu" }
  ],
  agentes: [
    { key: "AI-BE-01:", val: "Agente Backend — Laravel, endpoints REST y colas de trabajo" },
    { key: "AI-FE-02:", val: "Agente Frontend — Componentes React y diseño responsivo" },
    { key: "AI-MB-03:", val: "Agente Móvil — Builds y sincronización de Móvil La Tribu" },
    { key: "AI-DB/QA/OP:", val: "Agentes de SQL, pruebas E2E automatizadas y despliegue continuo" }
  ],
  contacto: [
    { key: "ubicación:", val: "Neiva, Huila, Colombia" },
    { key: "disponibilidad:", val: "Proyectos freelance, desarrollo Full Stack y Backend Laravel" },
    { key: "correo:", val: "jhonny.yunda@devteam.co" },
    { key: "github:", val: "https://github.com" }
  ]
};

const JHONNY_PROJECTS = [
  {
    proyecto: "SIGMAP-AQUA",
    rolEnProyecto: "Arquitectura Backend & Full Stack",
    descripcion:
      "Sistema integral de gestión y monitoreo para acueducto y recursos hídricos con control de suscriptores, lecturas, facturación y reportes en tiempo real.",
    detalles: [
      "Diseño de base de datos relacional normalizada para suscriptores, medidores, lecturas y cobros.",
      "Desarrollo de API REST y panel administrativo con roles diferenciados y alertas operativas.",
      "Generación automatizada de reportes de consumo y métricas visuales para toma de decisiones."
    ],
    tags: ["Laravel", "PHP 8+", "MySQL", "REST API", "Chart.js"],
    repoUrl: "https://github.com"
  },
  {
    proyecto: "La Tribu",
    rolEnProyecto: "Desarrollo Web Full Stack",
    descripcion:
      "Plataforma web moderna para la gestión digital de La Tribu, integrando experiencia interactiva para usuarios y panel administrativo completo.",
    detalles: [
      "Arquitectura web responsiva con frontend modular y backend estructurado en Laravel.",
      "Sistema de autenticación segura, control de permisos y administración dinámica de contenidos.",
      "Preparada como núcleo web conectado directamente con la aplicación móvil."
    ],
    tags: ["React", "Laravel", "MySQL", "CSS Modular", "Auth"],
    repoUrl: "https://github.com"
  },
  {
    proyecto: "Móvil La Tribu",
    rolEnProyecto: "Desarrollo Móvil & Integración API",
    descripcion:
      "Aplicación móvil conectada al ecosistema de La Tribu mediante API REST segura para ofrecer acceso inmediato y sincronización en tiempo real.",
    detalles: [
      "Integración completa con los endpoints de autenticación por tokens y sincronización de datos.",
      "Interfaz móvil fluida diseñada para navegación rápida desde dispositivos Android e iOS.",
      "Arquitectura compartida con La Tribu Web garantizando consistencia de datos en todo momento."
    ],
    tags: ["Móvil", "REST API", "Sanctum", "Sync", "UX"],
    repoUrl: "https://github.com"
  }
];

const JHONNY_CAPABILITIES = [
  {
    num: "01",
    title: "Arquitectura Backend & APIs",
    desc: "Servicios REST en PHP/Laravel seguros, escalables y bien documentados para web y aplicaciones móviles."
  },
  {
    num: "02",
    title: "Sistemas de Gestión a Medida",
    desc: "Plataformas administrativas como SIGMAP-AQUA con roles, control de lecturas, reportes y métricas."
  },
  {
    num: "03",
    title: "Ecosistemas Web + Móvil",
    desc: "Construcción integrada de plataformas web y apps móviles sincronizadas bajo un solo núcleo de datos."
  },
  {
    num: "04",
    title: "Flujos con Agentes de IA",
    desc: "Automatización inteligente de desarrollo, pruebas y despliegue apoyada en orquestación multi-agente."
  }
];

const JHONNY_EDUCATION = [
  {
    badge: "En curso · SENA Huila",
    title: "Tecnología en Análisis y Desarrollo de Software",
    place: "SENA — Centro de Formación Agroindustrial, Huila"
  },
  {
    badge: "Especialización práctica",
    title: "Arquitectura Backend, APIs REST & Automatización con IA",
    place: "Proyectos reales en producción · Neiva, Huila"
  }
];

const JHONNY_CERTIFICATES = [
  "Desarrollo Backend con PHP y Laravel",
  "Diseño y Modelado de Bases de Datos SQL",
  "Construcción de APIs REST Seguras",
  "Integración de Flujos con Inteligencia Artificial"
];

const TECH_CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "otros", label: "Móvil & IA" }
];

const JHONNY_TECH_STACK = [
  { name: "Laravel & PHP 8+", category: "backend", catLabel: "Backend", note: "Arquitectura MVC, migraciones, Sanctum y colas." },
  { name: "REST APIs", category: "backend", catLabel: "Backend", note: "Endpoints seguros y escalables para web y móvil." },
  { name: "MySQL", category: "backend", catLabel: "Backend", note: "Modelado relacional, índices y consultas optimizadas." },
  { name: "PostgreSQL", category: "backend", catLabel: "Backend", note: "Persistencia robusta e integridad transaccional." },
  { name: "Autenticación & Roles", category: "backend", catLabel: "Seguridad", note: "Control granular de permisos y sesiones por token." },
  { name: "React", category: "frontend", catLabel: "Frontend", note: "Interfaces modernas, componentes reutilizables y estado." },
  { name: "JavaScript ES6+", category: "frontend", catLabel: "Frontend", note: "Lógica asíncrona, consumo de APIs e interactividad." },
  { name: "HTML5 & CSS3 Modular", category: "frontend", catLabel: "Frontend", note: "Diseño responsivo profesional y animaciones limpias." },
  { name: "Desarrollo Móvil & Sync", category: "otros", catLabel: "Móvil", note: "Apps conectadas al backend en tiempo real (Móvil La Tribu)." },
  { name: "Orquestación Agentes IA", category: "otros", catLabel: "IA", note: "Automatización de desarrollo, QA y despliegue continuo." },
  { name: "Git & GitHub", category: "otros", catLabel: "Workflow", note: "Control de versiones, ramas y trabajo colaborativo." },
  { name: "UML & Requisitos", category: "otros", catLabel: "Diseño", note: "Documentación técnica clara antes de escribir código." }
];

const JhonnyApartado = (props) => {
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
      ? JHONNY_TECH_STACK
      : JHONNY_TECH_STACK.filter((item) => item.category === activeCategory);

  const runCommand = (cmd) => {
    const clean = cmd.trim().toLowerCase();
    if (!clean) return;
    if (clean === "help") {
      setActiveCommand("help");
      setCustomMessage("Comandos disponibles: whoami, stack, proyectos, agentes, contacto");
      return;
    }
    if (TERMINAL_COMMANDS[clean]) {
      setActiveCommand(clean);
      setCustomMessage("");
    } else {
      setActiveCommand(clean);
      setCustomMessage(`Comando "${clean}" no reconocido. Prueba: whoami, stack, proyectos, agentes, contacto`);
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
    <div className="jhonny-profile-scope">
      <DeveloperProfile miembro={jhonnyData} {...props}>
        {/* 02 / Terminal Interactiva */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">02 / Terminal interactiva</h2>
          </div>

          <div className="jhonny-terminal-window">
            <div className="jhonny-terminal-bar">
              <div className="jhonny-terminal-dots">
                <span className="jhonny-dot jhonny-dot-red" />
                <span className="jhonny-dot jhonny-dot-yellow" />
                <span className="jhonny-dot jhonny-dot-green" />
                <span className="jhonny-terminal-title">jhonny@neiva:~</span>
              </div>

              <div className="jhonny-terminal-cmds">
                {Object.keys(TERMINAL_COMMANDS).map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    className={`jhonny-cmd-chip ${activeCommand === cmd ? 'active' : ''}`}
                    onClick={() => runCommand(cmd)}
                  >
                    $ {cmd}
                  </button>
                ))}
              </div>
            </div>

            <div className="jhonny-terminal-body">
              <div className="jhonny-terminal-prompt-line">
                jhonny@neiva:~$ <span>{activeCommand}</span>
              </div>

              {customMessage ? (
                <p style={{ marginBottom: '12px', color: '#fbbf24' }}>{customMessage}</p>
              ) : (
                <ul className="jhonny-terminal-output">
                  {currentLines.map((line) => (
                    <li key={line.key}>
                      <span className="jhonny-terminal-key">{line.key}</span> {line.val}
                    </li>
                  ))}
                </ul>
              )}

              <form onSubmit={handleTerminalSubmit} className="jhonny-terminal-input-form">
                <span className="jhonny-terminal-prefix">jhonny@neiva:~$</span>
                <input
                  type="text"
                  className="jhonny-terminal-input"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  placeholder="Escribe un comando (whoami, stack, proyectos, agentes, contacto) y presiona Enter..."
                  aria-label="Comando de terminal"
                />
              </form>
            </div>
          </div>
        </article>

        {/* 03 / Oficina Virtual de Agentes IA */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">03 / Oficina virtual de agentes IA</h2>
          </div>
          <AiAgentsOffice />
        </article>

        {/* 04 / Proyectos Destacados con Modal */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">04 / Proyectos destacados</h2>
          </div>

          <div className="jhonny-projects-grid">
            {JHONNY_PROJECTS.map((item) => (
              <div key={item.proyecto} className="jhonny-project-card">
                <span className="jhonny-project-role">{item.rolEnProyecto}</span>
                <h3 className="jhonny-project-title">{item.proyecto}</h3>
                <p className="jhonny-project-desc">{item.descripcion}</p>
                <div className="jhonny-project-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="jhonny-project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="jhonny-project-actions">
                  <button
                    type="button"
                    className="jhonny-project-detail-btn"
                    onClick={() => setSelectedProject(item)}
                  >
                    Ver detalles →
                  </button>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jhonny-project-link"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* 05 / Qué Puedo Construir */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">05 / Qué puedo construir</h2>
          </div>

          <div className="jhonny-build-grid">
            {JHONNY_CAPABILITIES.map((cap) => (
              <div key={cap.num} className="jhonny-build-card">
                <span className="jhonny-build-num">{`${cap.num} //`}</span>
                <h3 className="jhonny-build-title">{cap.title}</h3>
                <p className="jhonny-build-desc">{cap.desc}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 06 / Formación y Certificaciones */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">06 / Formación y certificaciones</h2>
          </div>

          <div className="jhonny-edu-grid">
            {JHONNY_EDUCATION.map((edu) => (
              <div key={edu.title} className="jhonny-edu-card">
                <span className="jhonny-edu-badge">{edu.badge}</span>
                <h3 className="jhonny-edu-title">{edu.title}</h3>
                <p className="jhonny-edu-place">{edu.place}</p>
              </div>
            ))}
          </div>

          <div className="jhonny-certs-box">
            <span className="jhonny-certs-label">{"// Certificaciones y enfoques"}</span>
            <div className="jhonny-certs-list">
              {JHONNY_CERTIFICATES.map((cert) => (
                <span key={cert} className="jhonny-cert-pill">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* 07 / Stack Tecnológico con Filtros */}
        <article className="dev-panel dev-panel-wide">
          <div className="jhonny-panel-top">
            <div className="dev-panel-header">
              <span className="dev-panel-accent">{"//"}</span>
              <h2 className="dev-panel-title">07 / Stack tecnológico</h2>
            </div>

            <div className="jhonny-filter-tabs" role="tablist" aria-label="Filtrar tecnologías">
              {TECH_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`jhonny-filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="jhonny-tech-grid">
            {filteredTech.map((tech) => (
              <div key={tech.name} className="jhonny-tech-card">
                <div className="jhonny-tech-top">
                  <span className="jhonny-tech-name">{tech.name}</span>
                  <span className="jhonny-tech-cat">{tech.catLabel}</span>
                </div>
                <p className="jhonny-tech-note">{tech.note}</p>
              </div>
            ))}
          </div>
        </article>

        {/* 08 / Contacto Directo */}
        <article className="dev-panel dev-panel-wide">
          <div className="dev-panel-header">
            <span className="dev-panel-accent">{"//"}</span>
            <h2 className="dev-panel-title">08 / Contacto directo</h2>
          </div>

          <div className="jhonny-contact-grid">
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                if (props.onNavigateContact) props.onNavigateContact();
              }}
              className="jhonny-contact-card jhonny-contact-card-wa"
            >
              <div className="jhonny-contact-head">
                <span className="jhonny-contact-label">Mensaje directo</span>
              </div>
              <span className="jhonny-contact-value">Ir al formulario de contacto →</span>
            </a>

            <a
              href="mailto:jhonny.yunda@devteam.co"
              className="jhonny-contact-card"
            >
              <div className="jhonny-contact-head">
                <span className="jhonny-contact-label">Correo</span>
                <button
                  type="button"
                  className={`jhonny-copy-btn ${copiedField === 'email' ? 'copied' : ''}`}
                  onClick={(e) => handleCopy(e, 'email', 'jhonny.yunda@devteam.co')}
                >
                  {copiedField === 'email' ? '¡Copiado! ✓' : 'Copiar'}
                </button>
              </div>
              <span className="jhonny-contact-value">jhonny.yunda@devteam.co</span>
            </a>

            <div className="jhonny-contact-card">
              <div className="jhonny-contact-head">
                <span className="jhonny-contact-label">Ubicación</span>
              </div>
              <span className="jhonny-contact-value">Neiva, Huila · Colombia</span>
            </div>

            <a
              href={jhonnyData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="jhonny-contact-card"
            >
              <div className="jhonny-contact-head">
                <span className="jhonny-contact-label">GitHub</span>
              </div>
              <span className="jhonny-contact-value">Ver repositorios ↗</span>
            </a>
          </div>

          <div className="jhonny-cv-bar">
            <div className="jhonny-cv-info">
              <span className="jhonny-cv-title">¿Trabajamos en tu próximo proyecto?</span>
              <span className="jhonny-cv-sub">
                Disponible para desarrollo Backend Laravel, APIs REST, plataformas Web y aplicaciones Móviles.
              </span>
            </div>
            <button
              type="button"
              onClick={() => props.onNavigateContact && props.onNavigateContact()}
              className="jhonny-cv-btn"
            >
              Iniciar conversación →
            </button>
          </div>
        </article>
      </DeveloperProfile>

      {/* Modal de Detalle de Proyecto */}
      {selectedProject && (
        <div
          className="jhonny-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.proyecto}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="jhonny-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="jhonny-modal-top">
              <div>
                <span className="jhonny-project-role">{selectedProject.rolEnProyecto}</span>
                <h3 className="jhonny-project-title" style={{ fontSize: '1.3rem', marginTop: '4px' }}>
                  {selectedProject.proyecto}
                </h3>
              </div>
              <button
                type="button"
                className="jhonny-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar detalle"
              >
                ✕
              </button>
            </div>

            <p className="jhonny-project-desc">{selectedProject.descripcion}</p>

            <div>
              <div className="jhonny-modal-subtitle">{"// Lo que construí"}</div>
              <ul className="jhonny-modal-list">
                {selectedProject.detalles.map((punto, idx) => (
                  <li key={idx}>{punto}</li>
                ))}
              </ul>
            </div>

            <div className="jhonny-project-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="jhonny-project-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="jhonny-modal-footer">
              <span className="jhonny-modal-hint">
                Proyecto desarrollado por Jhonny Stiven Yunda Guzman.
              </span>
              <button
                type="button"
                className="jhonny-filter-btn"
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

export default JhonnyApartado;
