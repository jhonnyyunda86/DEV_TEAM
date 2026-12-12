import React, { useState, useEffect } from 'react';

const AI_AGENTS = [
  {
    id: 'backend',
    name: 'Agente Backend',
    codename: 'AI-BE-01',
    role: 'Arquitectura PHP & Laravel',
    project: 'SIGMAP-AQUA',
    status: 'Optimizando endpoints REST',
    bubble: 'POST /lecturas 200 OK',
    shirtColor: '#38bdf8',
    visorColor: '#7dd3fc',
    deskX: 70,
    deskY: 66,
    lineToHub: 'M 175 112 L 340 165',
    progress: 92,
    tools: ['Laravel', 'Sanctum', 'Queues']
  },
  {
    id: 'frontend',
    name: 'Agente Frontend',
    codename: 'AI-FE-02',
    role: 'Interfaces React & UX',
    project: 'La Tribu Web',
    status: 'Renderizando módulos UI',
    bubble: '<Dashboard sync />',
    shirtColor: '#818cf8',
    visorColor: '#c7d2fe',
    deskX: 350,
    deskY: 36,
    lineToHub: 'M 410 112 L 410 150',
    progress: 88,
    tools: ['React', 'CSS Grid', 'State']
  },
  {
    id: 'mobile',
    name: 'Agente Móvil',
    codename: 'AI-MB-03',
    role: 'Sincronización App Móvil',
    project: 'Móvil La Tribu',
    status: 'Compilando build móvil',
    bubble: 'Sync Token ✓',
    shirtColor: '#10b981',
    visorColor: '#6ee7b7',
    deskX: 625,
    deskY: 66,
    lineToHub: 'M 640 112 L 480 165',
    progress: 95,
    tools: ['Mobile API', 'Push', 'Offline']
  },
  {
    id: 'database',
    name: 'Agente Datos',
    codename: 'AI-DB-04',
    role: 'Modelado SQL & Índices',
    project: 'SIGMAP-AQUA',
    status: 'Indexando consultas MySQL',
    bubble: 'Query 1.8ms ⚡',
    shirtColor: '#f59e0b',
    visorColor: '#fde68a',
    deskX: 70,
    deskY: 238,
    lineToHub: 'M 175 270 L 340 212',
    progress: 90,
    tools: ['MySQL', 'PostgreSQL', 'Migrations']
  },
  {
    id: 'qa',
    name: 'Agente QA & Tests',
    codename: 'AI-QA-05',
    role: 'Pruebas Automatizadas',
    project: 'Ecosistema Completo',
    status: 'Ejecutando suite E2E',
    bubble: '48/48 Tests ✓',
    shirtColor: '#ec4899',
    visorColor: '#fbcfe8',
    deskX: 350,
    deskY: 274,
    lineToHub: 'M 410 274 L 410 232',
    progress: 100,
    tools: ['PHPUnit', 'Jest', 'CI/CD']
  },
  {
    id: 'devops',
    name: 'Agente DevOps',
    codename: 'AI-OP-06',
    role: 'Despliegue & Monitoreo',
    project: 'Cloud Production',
    status: 'Monitoreando latencia',
    bubble: 'Uptime 99.98%',
    shirtColor: '#06b6d4',
    visorColor: '#a5f3fc',
    deskX: 625,
    deskY: 238,
    lineToHub: 'M 640 270 L 480 212',
    progress: 96,
    tools: ['Docker', 'Nginx', 'SSL']
  }
];

const ACTIVITY_FEED = [
  { agent: 'AI-BE-01', text: 'Endpoint /api/v1/sigmap-aqua/lecturas validado en 14ms.' },
  { agent: 'AI-FE-02', text: 'Componente interactivo de La Tribu compilado sin advertencias.' },
  { agent: 'AI-MB-03', text: 'Sincronización de sesión móvil completada para Móvil La Tribu.' },
  { agent: 'AI-DB-04', text: 'Índices compuestos aplicados en tabla sigmap_consumos.' },
  { agent: 'AI-QA-05', text: 'Suite de regresión automatizada aprobada (48/48 pruebas).' },
  { agent: 'AI-OP-06', text: 'Contenedores saludables · Latencia estable en producción.' }
];

const AiAgentsOffice = () => {
  const [selectedId, setSelectedId] = useState('backend');
  const [sprintMode, setSprintMode] = useState(false);
  const [deploying, setDeploying] = useState(false);
  const [feedIndex, setFeedIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFeedIndex((prev) => (prev + 1) % ACTIVITY_FEED.length);
    }, sprintMode ? 1800 : 3400);
    return () => clearInterval(interval);
  }, [sprintMode]);

  const handleDeploy = () => {
    setDeploying(true);
    setTimeout(() => setDeploying(false), 2600);
  };

  const selectedAgent = AI_AGENTS.find((a) => a.id === selectedId) || AI_AGENTS[0];
  const currentLog = ACTIVITY_FEED[feedIndex];

  return (
    <div className={`ai-office-wrapper ${sprintMode ? 'sprint-mode' : ''} ${deploying ? 'deploy-mode' : ''}`}>
      {/* Barra superior de control de la oficina */}
      <div className="ai-office-toolbar">
        <div className="ai-office-status-pill">
          <span className="ai-office-live-dot" />
          <span>
            {deploying
              ? 'DESPLEGANDO EN PRODUCCIÓN · TODOS LOS AGENTES SINCRONIZADOS'
              : sprintMode
                ? 'OFICINA IA ACTIVA · MODO SPRINT (2x VELOCIDAD)'
                : 'OFICINA IA ACTIVA · 6 AGENTES TRABAJANDO EN PARALELO'}
          </span>
        </div>

        <div className="ai-office-controls">
          <button
            type="button"
            className={`ai-office-btn ${sprintMode ? 'active' : ''}`}
            onClick={() => setSprintMode((prev) => !prev)}
          >
            {sprintMode ? '⚡ Sprint Activo' : '⚡ Modo Sprint'}
          </button>
          <button
            type="button"
            className="ai-office-btn ai-office-btn-deploy"
            onClick={handleDeploy}
          >
            {deploying ? '✓ Sincronizando...' : '🚀 Simular Deploy'}
          </button>
        </div>
      </div>

      {/* Escena SVG interactiva de la oficina con personitas trabajando */}
      <div className="ai-office-stage">
        <svg
          viewBox="0 0 820 385"
          className="ai-office-svg"
          role="img"
          aria-label="Oficina virtual con 6 agentes de inteligencia artificial trabajando en sus escritorios"
        >
          <defs>
            <pattern id="officeGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="rgba(148, 163, 184, 0.08)"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={deploying ? '#10b981' : '#38bdf8'} stopOpacity="0.32" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="deskTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#162238" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>

          {/* Piso de la oficina */}
          <rect x="8" y="8" width="804" height="369" rx="14" fill="#070d1a" stroke="rgba(148, 163, 184, 0.16)" />
          <rect x="8" y="8" width="804" height="369" rx="14" fill="url(#officeGrid)" />

          {/* Plantas decorativas de oficina en esquinas */}
          <g opacity="0.7">
            <circle cx="32" cy="32" r="10" fill="#064e3b" />
            <circle cx="28" cy="28" r="5" fill="#10b981" />
            <circle cx="36" cy="30" r="4.5" fill="#34d399" />

            <circle cx="788" cy="32" r="10" fill="#064e3b" />
            <circle cx="784" cy="28" r="5" fill="#10b981" />
            <circle cx="792" cy="31" r="4.5" fill="#34d399" />

            <circle cx="32" cy="352" r="10" fill="#064e3b" />
            <circle cx="29" cy="349" r="5" fill="#10b981" />
            <circle cx="36" cy="354" r="4.5" fill="#34d399" />

            <circle cx="788" cy="352" r="10" fill="#064e3b" />
            <circle cx="785" cy="349" r="5" fill="#10b981" />
            <circle cx="792" cy="354" r="4.5" fill="#34d399" />
          </g>

          {/* Conexiones de red desde cada escritorio al Núcleo Central IA */}
          {AI_AGENTS.map((agent) => (
            <g key={`link-${agent.id}`}>
              <path
                d={agent.lineToHub}
                fill="none"
                stroke={selectedId === agent.id || deploying ? agent.shirtColor : 'rgba(56, 189, 248, 0.25)'}
                strokeWidth={selectedId === agent.id ? 2.4 : 1.5}
                strokeDasharray="6 6"
                className="ai-data-line"
              />
            </g>
          ))}

          {/* Núcleo Central / Mesa de Orquestación IA */}
          <g transform="translate(410, 190)">
            <circle r="76" fill="url(#hubGlow)" className="ai-hub-pulse" />
            <rect
              x="-74"
              y="-38"
              width="148"
              height="76"
              rx="14"
              fill="#0c1528"
              stroke={deploying ? '#10b981' : '#38bdf8'}
              strokeWidth="1.8"
            />
            <circle cx="-54" cy="-20" r="4" fill="#10b981" className="ai-blink-dot" />
            <text
              x="0"
              y="-14"
              textAnchor="middle"
              fill="#94a3b8"
              fontFamily="JetBrains Mono, Consolas, monospace"
              fontSize="8.5"
              fontWeight="700"
            >
              CENTRAL AI HUB
            </text>
            <text
              x="0"
              y="6"
              textAnchor="middle"
              fill="#f8fafc"
              fontFamily="Inter, sans-serif"
              fontSize="12"
              fontWeight="800"
            >
              JHONNY CORE
            </text>
            <text
              x="0"
              y="22"
              textAnchor="middle"
              fill={deploying ? '#34d399' : '#38bdf8'}
              fontFamily="JetBrains Mono, Consolas, monospace"
              fontSize="9"
            >
              {deploying ? 'DEPLOYING v2.4 ✓' : '6 AGENTS ONLINE'}
            </text>
          </g>

          {/* Estaciones de trabajo con personitas animadas */}
          {AI_AGENTS.map((agent, index) => {
            const isSelected = selectedId === agent.id;
            return (
              <g
                key={agent.id}
                transform={`translate(${agent.deskX}, ${agent.deskY})`}
                className={`ai-workstation ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedId(agent.id)}
                style={{ cursor: 'pointer' }}
              >
                {/* Halo de selección */}
                {isSelected && (
                  <rect
                    x="-10"
                    y="-12"
                    width="144"
                    height="104"
                    rx="12"
                    fill="rgba(56, 189, 248, 0.08)"
                    stroke={agent.shirtColor}
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                )}

                {/* Burbuja flotante de tarea */}
                <g className="ai-task-bubble" style={{ animationDelay: `${index * 0.35}s` }}>
                  <rect
                    x="4"
                    y="-22"
                    width="116"
                    height="19"
                    rx="9.5"
                    fill="#0b1324"
                    stroke={agent.shirtColor}
                    strokeOpacity="0.65"
                    strokeWidth="1"
                  />
                  <text
                    x="62"
                    y="-9.5"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontFamily="JetBrains Mono, Consolas, monospace"
                    fontSize="8.2"
                    fontWeight="600"
                  >
                    {deploying ? 'Sync OK ✓' : agent.bubble}
                  </text>
                </g>

                {/* Escritorio */}
                <rect
                  x="0"
                  y="24"
                  width="124"
                  height="44"
                  rx="8"
                  fill="url(#deskTop)"
                  stroke={isSelected ? agent.shirtColor : 'rgba(148, 163, 184, 0.25)'}
                  strokeWidth="1.2"
                />

                {/* Monitor izquierdo y derecho */}
                <rect x="16" y="29" width="38" height="22" rx="3" fill="#060c18" stroke={agent.shirtColor} strokeWidth="1.2" />
                <rect x="64" y="29" width="34" height="22" rx="3" fill="#060c18" stroke="rgba(148, 163, 184, 0.4)" strokeWidth="1" />

                {/* Líneas de código animadas en monitor */}
                <line x1="21" y1="35" x2="46" y2="35" stroke={agent.shirtColor} strokeWidth="1.8" className="ai-screen-line" />
                <line x1="21" y1="40" x2="39" y2="40" stroke="#94a3b8" strokeWidth="1.5" className="ai-screen-line" />
                <line x1="21" y1="45" x2="49" y2="45" stroke="#10b981" strokeWidth="1.5" className="ai-screen-line" />

                <line x1="69" y1="36" x2="91" y2="36" stroke="#818cf8" strokeWidth="1.6" />
                <line x1="69" y1="42" x2="85" y2="42" stroke="#38bdf8" strokeWidth="1.6" />

                {/* Taza de café */}
                <circle cx="110" cy="40" r="4.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="0.9" />
                <circle cx="110" cy="40" r="2.2" fill="#78350f" />

                {/* Personita (Agente IA) trabajando */}
                <g className="ai-person" style={{ animationDelay: `${index * 0.28}s` }}>
                  {/* Silla ergonómica */}
                  <rect x="44" y="64" width="36" height="10" rx="5" fill="#1e293b" stroke="rgba(148,163,184,0.3)" />

                  {/* Cuerpo / hombros */}
                  <path
                    d="M 42 66 C 42 54, 82 54, 82 66 Z"
                    fill={agent.shirtColor}
                  />

                  {/* Manitos tecleando */}
                  <circle cx="49" cy="54" r="3.4" fill="#fde68a" className="ai-hand-left" />
                  <circle cx="75" cy="54" r="3.4" fill="#fde68a" className="ai-hand-right" />

                  {/* Cabeza */}
                  <circle cx="62" cy="48" r="10.5" fill="#f1f5f9" stroke="#0f172a" strokeWidth="1.5" />

                  {/* Visor IA / Lentes luminosos */}
                  <rect x="54" y="44" width="16" height="5" rx="2.5" fill="#0f172a" />
                  <rect x="56" y="45.5" width="12" height="2" rx="1" fill={agent.visorColor} />

                  {/* Diadema / Headset */}
                  <path d="M 51 47 A 11 11 0 0 1 73 47" fill="none" stroke="#334155" strokeWidth="2" />
                </g>

                {/* Etiqueta inferior del agente */}
                <text
                  x="62"
                  y="85"
                  textAnchor="middle"
                  fill={isSelected ? '#f8fafc' : '#cbd5e1'}
                  fontFamily="Inter, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {agent.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Panel inferior: Inspector del agente seleccionado + feed en tiempo real */}
      <div className="ai-office-inspector">
        <div className="ai-inspector-card">
          <div className="ai-inspector-head">
            <div>
              <span className="ai-inspector-code" style={{ color: selectedAgent.shirtColor }}>
                {selectedAgent.codename} · {selectedAgent.project}
              </span>
              <h3 className="ai-inspector-name">{selectedAgent.name}</h3>
            </div>
            <span className="ai-inspector-role">{selectedAgent.role}</span>
          </div>

          <p className="ai-inspector-task">
            <strong>Actividad actual:</strong> {selectedAgent.status}
          </p>

          <div className="ai-inspector-progress-row">
            <div className="ai-progress-track">
              <div
                className="ai-progress-fill"
                style={{
                  width: `${deploying ? 100 : selectedAgent.progress}%`,
                  background: selectedAgent.shirtColor
                }}
              />
            </div>
            <span className="ai-progress-pct">{deploying ? '100%' : `${selectedAgent.progress}%`}</span>
          </div>

          <div className="ai-inspector-tools">
            {selectedAgent.tools.map((tool) => (
              <span key={tool} className="ai-tool-chip">
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="ai-live-log-card">
          <div className="ai-live-log-head">
            <span className="ai-office-live-dot" />
            <span>LOG DE ORQUESTACIÓN EN VIVO</span>
          </div>
          <div className="ai-live-log-body">
            <span className="ai-log-agent">[{currentLog.agent}]</span> {currentLog.text}
          </div>
          <p className="ai-live-log-hint">
            Haz clic en cualquier personita de la oficina para inspeccionar su agente, proyecto y progreso.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AiAgentsOffice;
