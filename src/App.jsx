import { useState } from 'react'
import './App.css'

function BarberPoleIcon({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="25" y="8" width="14" height="48" rx="7" fill="#FAFAF7" stroke="#171717" strokeWidth="3" />
      <clipPath id="poleClip"><rect x="27" y="10" width="10" height="44" rx="5" /></clipPath>
      <g clipPath="url(#poleClip)">
        <rect x="27" y="10" width="10" height="44" fill="#FAFAF7" />
        <path d="M20 18L36 34M20 32L36 48M24 50L38 64M22 4L38 20" stroke="#DB4B46" strokeWidth="5" />
        <path d="M28 10L38 20M20 26L38 44M20 40L34 54" stroke="#2F5A66" strokeWidth="5" />
      </g>
      <rect x="21" y="5" width="22" height="7" rx="3.5" fill="#C8A96B" stroke="#171717" strokeWidth="3" />
      <rect x="21" y="52" width="22" height="7" rx="3.5" fill="#C8A96B" stroke="#171717" strokeWidth="3" />
    </svg>
  )
}

const services = [
  { name: 'Corte clásico', time: '45 min', price: '$250' },
  { name: 'Corte + barba', time: '60 min', price: '$350' },
]

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><BarberPoleIcon size={38} /></div>
          <div>
            <p>BARBERÍA</p>
            <strong>Jesús Juárez</strong>
          </div>
        </div>
        <button className="profile-button" type="button" aria-label="Abrir perfil">JJ</button>
      </header>

      <main>
        <section className="welcome-card">
          <div className="welcome-copy">
            <span className="eyebrow">TU ESTILO, TU MOMENTO</span>
            <h1>Hola, bienvenido</h1>
            <p>Reserva tu cita y luce impecable. Atención profesional, estilo auténtico y un servicio a tu medida.</p>
            <button className="primary-button" type="button">
              Reservar cita
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="hero-pole" aria-hidden="true">
            <BarberPoleIcon size={118} />
          </div>
        </section>

        <section className="next-section">
          <div className="section-heading">
            <div>
              <span>PRÓXIMA CITA</span>
              <h2>Tu próxima visita</h2>
            </div>
            <button type="button">Ver todas</button>
          </div>

          <article className="appointment-card">
            <div className="date-block">
              <span>MAY</span>
              <strong>24</strong>
            </div>
            <div className="appointment-info">
              <strong>Corte clásico</strong>
              <p><span>10:30 AM</span> · Jesús Juárez</p>
            </div>
            <button type="button" aria-label="Ver detalles de la cita">›</button>
          </article>
        </section>

        <section className="services-section">
          <div className="section-heading">
            <div>
              <span>SERVICIOS</span>
              <h2>Elige tu estilo</h2>
            </div>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <button className="service-card" type="button" key={service.name}>
                <div>
                  <strong>{service.name}</strong>
                  <span>{service.time}</span>
                </div>
                <b>{service.price}</b>
              </button>
            ))}
          </div>
        </section>
      </main>

      <nav className="bottom-nav" aria-label="Navegación principal">
        <button className="active" type="button" aria-label="Inicio"><span>⌂</span><small>Inicio</small></button>
        <button type="button" aria-label="Citas"><span>◷</span><small>Citas</small></button>
        <button className="nav-reserve" type="button" aria-label="Reservar">+</button>
        <button type="button" aria-label="Servicios"><span>✦</span><small>Servicios</small></button>
        <button type="button" aria-label="Perfil"><span>○</span><small>Perfil</small></button>
      </nav>
    </div>
  )
}

export default App
