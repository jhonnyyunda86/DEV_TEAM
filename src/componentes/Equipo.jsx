import React from 'react';
import { GithubIcon, LinkedinIcon, ArrowRightIcon } from './Icons';
import equipoCompletoImg from '../img/equipo_sin_fondo.png';
import './css/Equipo.css';

const getDeveloperUrl = (id) => `?dev=${encodeURIComponent(id)}`;

const Equipo = ({ miembros, descripcion, onSelectDeveloper }) => {
  const openDeveloper = (id) => {
    if (onSelectDeveloper) {
      onSelectDeveloper(id);
    } else {
      window.location.assign(getDeveloperUrl(id));
    }
  };

  const handleCardClick = (e, id) => {
    if (e.target.closest('a, button')) return;
    openDeveloper(id);
  };

  const handleProfileLinkClick = (e, id) => {
    e.preventDefault();
    openDeveloper(id);
  };

  return (
    <section id="equipo" className="equipo-section code-watermark-section">
      <div className="container">
        <span className="section-tag">
          <span>03 / equipo</span>
          <span className="tech-stripes">{"///"}</span>
        </span>
        <h2 className="section-title">Quiénes somos</h2>

        {descripcion && (
          <p className="equipo-subtitle">{descripcion}</p>
        )}

        {/* Apartado destacado con la foto de todo el equipo */}
        <div className="equipo-group-showcase">
          <div className="equipo-group-visual">
            <div className="equipo-group-glow" aria-hidden="true" />
            <img
              src={equipoCompletoImg}
              alt="Todo el equipo de desarrollo DevTeam"
              className="equipo-group-img"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="equipo-group-info">
            <span className="equipo-group-badge">{"// EQUIPO COMPLETO · DEVTEAM"}</span>
            <h3 className="equipo-group-title">
              Unidos por la ingeniería de software y la innovación
            </h3>
            <p className="equipo-group-text">
              Combinamos arquitectura backend, interfaces modernas, aplicaciones móviles y análisis técnico para acompañar cada proyecto desde la idea inicial hasta su despliegue en producción.
            </p>
            <div className="equipo-group-stats">
              <div className="equipo-stat-item">
                <span className="equipo-stat-num">4</span>
                <span className="equipo-stat-label">Desarrolladores</span>
              </div>
              <div className="equipo-stat-item">
                <span className="equipo-stat-num">6+</span>
                <span className="equipo-stat-label">Proyectos activos</span>
              </div>
              <div className="equipo-stat-item">
                <span className="equipo-stat-num">360°</span>
                <span className="equipo-stat-label">Web · Móvil · APIs</span>
              </div>
            </div>
          </div>
        </div>

        <div className="equipo-grid">
          {miembros?.map((miembro) => (
            <article
              key={miembro.id}
              className="miembro-card miembro-card-interactive"
              onClick={(e) => handleCardClick(e, miembro.id)}
            >
              <div className={`miembro-avatar ${miembro.foto ? 'has-photo' : ''}`}>
                {miembro.foto ? (
                  <img
                    src={miembro.foto}
                    alt={miembro.nombre}
                    className="miembro-foto-img"
                  />
                ) : (
                  miembro.iniciales
                )}
              </div>

              <h3 className="miembro-nombre">{miembro.nombre}</h3>
              <span className="miembro-rol">{miembro.rol}</span>
              <p className="miembro-bio">{miembro.bio}</p>

              <div className="miembro-footer">
                <div className="miembro-socials">
                  <a
                    href={miembro.github || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label={`GitHub de ${miembro.nombre}`}
                  >
                    <GithubIcon size={18} />
                  </a>
                  <a
                    href={miembro.linkedin || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label={`LinkedIn de ${miembro.nombre}`}
                  >
                    <LinkedinIcon size={18} />
                  </a>
                </div>

                <a
                  href={getDeveloperUrl(miembro.id)}
                  onClick={(e) => handleProfileLinkClick(e, miembro.id)}
                  className="miembro-perfil-link"
                  aria-label={`Ver apartado de ${miembro.nombre}`}
                >
                  <span>Ver perfil</span>
                  <ArrowRightIcon size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Equipo;
