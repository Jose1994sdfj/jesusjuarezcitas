import { useId, useState } from 'react'
import BookingFlow from './components/BookingFlow.jsx'
import useAppointmentRequests from './hooks/useAppointmentRequests.js'
import './App.css'

function BarberPoleIcon({ size = 44 }) {
  const clipId = useId()

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="25" y="8" width="14" height="48" rx="7" fill="#FAFAF7" stroke="#171717" strokeWidth="3" />
      <clipPath id={clipId}><rect x="27" y="10" width="10" height="44" rx="5" /></clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect x="27" y="10" width="10" height="44" fill="#FAFAF7" />
        <path d="M20 18L36 34M20 32L36 48M24 50L38 64M22 4L38 20" stroke="#DB4B46" strokeWidth="5" />
        <path d="M28 10L38 20M20 26L38 44M20 40L34 54" stroke="#2F5A66" strokeWidth="5" />
      </g>
      <rect x="21" y="5" width="22" height="7" rx="3.5" fill="#C8A96B" stroke="#171717" strokeWidth="3" />
      <rect x="21" y="52" width="22" height="7" rx="3.5" fill="#C8A96B" stroke="#171717" strokeWidth="3" />
    </svg>
  )
}

function formatAppointmentDate(value) {
  return new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${value}T00:00:00`))
}

function AppointmentRequestCard({ request }) {
  const date = new Date(`${request.date}T00:00:00`)
  const month = new Intl.DateTimeFormat('es-MX', { month: 'short' })
    .format(date)
    .replace('.', '')
    .toUpperCase()
  const isConfirmed = request.status === 'confirmed'

  return (
    <article className="appointment-card">
      <div className="date-block">
        <span>{month}</span>
        <strong>{date.getDate()}</strong>
      </div>
      <div className="appointment-info">
        <strong>{request.serviceName}</strong>
        <p><span>Hora preferida:</span> {request.time}</p>
        <small className={`appointment-status ${isConfirmed ? 'confirmed' : ''}`} role={isConfirmed ? 'status' : undefined}>
          {isConfirmed ? 'La barbería aceptó tu cita' : 'Pendiente de confirmación'}
        </small>
      </div>
    </article>
  )
}

const services = [
  { name: 'Corte normal', price: '$150' },
  { name: 'Corte y barba', price: '$200' },
  { name: 'Barba', price: '$90' },
  { name: 'Ceja', price: '$50' },
  { name: 'Corte + barba + ceja', price: '$220' },
  { name: 'Corte, greca y diseño', price: '$220' },
  { name: 'Ritual VIP completo con toalla caliente', price: '$280' },
]

const loyaltyPreviewData = {
  completedAppointments: 5,
  completedCuts: 5,
  cutsForReward: 6,
  rewardDiscount: 60,
}

const topTabs = [
  { id: 'paquetes', label: 'Paquetes', icon: '◇' },
  { id: 'barberos', label: 'Barberos', icon: '✂' },
  { id: 'galeria', label: 'Galería', icon: '▧' },
  { id: 'ayuda', label: 'Ayuda', icon: '?' },
]

function App() {
  const [activeScreen, setActiveScreen] = useState('inicio')
  const [screenBeforeBooking, setScreenBeforeBooking] = useState('inicio')
  const { requests, storageError, addRequest } = useAppointmentRequests()

  const cutsRemaining = Math.max(loyaltyPreviewData.cutsForReward - loyaltyPreviewData.completedCuts, 0)
  const cutProgress = Math.min(
    (loyaltyPreviewData.completedCuts / loyaltyPreviewData.cutsForReward) * 100,
    100,
  )

  const navigate = (screen) => setActiveScreen(screen)

  function openBooking() {
    setScreenBeforeBooking(activeScreen)
    setActiveScreen('reservar')
  }

  function finishBooking() {
    setActiveScreen('citas')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-banner">
          <div className="brand-banner-mark"><BarberPoleIcon size={38} /></div>
          <div className="brand-banner-copy">
            <span>BARBERÍA</span>
            <strong>Jesús Juárez</strong>
          </div>
        </div>
        <nav className="top-tabs" aria-label="Explorar la barbería">
          {topTabs.map((tab) => (
            <button
              className={activeScreen === tab.id ? 'active' : ''}
              type="button"
              key={tab.id}
              onClick={() => navigate(tab.id)}
              aria-current={activeScreen === tab.id ? 'page' : undefined}
            >
              <span aria-hidden="true">{tab.icon}</span>
              <small>{tab.label}</small>
            </button>
          ))}
        </nav>
      </header>

      <main>
        {activeScreen === 'inicio' && (
          <section className="welcome-card">
            <div className="card-glow" aria-hidden="true"></div>
            <div className="hero-pole" aria-hidden="true">
              <BarberPoleIcon size={96} />
            </div>
            <div className="welcome-copy">
              <span className="eyebrow">TU ESTILO, TU MOMENTO</span>
              <h1>Hola, bienvenido</h1>
              <p>Reserva tu cita y luce impecable. Atención profesional, estilo auténtico y un servicio a tu medida.</p>
              <button className="primary-button" type="button" onClick={openBooking}>
                Reservar cita
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </section>
        )}

        {activeScreen === 'inicio' && (
          <>
            <section className="dashboard-section">
              <div className="section-heading">
                <div>
                  <span>MI ACTIVIDAD</span>
                  <h2>Tu progreso en la barbería</h2>
                </div>
              </div>

              <div className="dashboard-stats">
                <article className="stat-card">
                  <span>CITAS ATENDIDAS</span>
                  <strong>{loyaltyPreviewData.completedAppointments}</strong>
                  <small>visitas completadas</small>
                </article>
                <article className="stat-card stat-card-reward">
                  <span>PRÓXIMO PREMIO</span>
                  <strong>{loyaltyPreviewData.rewardDiscount}%</strong>
                  <small>de descuento en tu sexto corte</small>
                </article>
              </div>

              <article className="loyalty-card">
                <div className="loyalty-card-heading">
                  <div>
                    <span>PROGRAMA DE LEALTAD</span>
                    <h3>Tu sexto corte tiene {loyaltyPreviewData.rewardDiscount}% de descuento</h3>
                  </div>
                  <div className="loyalty-badge">{loyaltyPreviewData.rewardDiscount}%</div>
                </div>
                <div
                  className="loyalty-progress"
                  role="progressbar"
                  aria-label="Progreso hacia el descuento del sexto corte"
                  aria-valuemin={0}
                  aria-valuemax={loyaltyPreviewData.cutsForReward}
                  aria-valuenow={loyaltyPreviewData.completedCuts}
                >
                  <span style={{ width: `${cutProgress}%` }}></span>
                </div>
                <div className="loyalty-progress-label">
                  <strong>{loyaltyPreviewData.completedCuts} de {loyaltyPreviewData.cutsForReward} cortes</strong>
                  <span>{cutsRemaining ? `Te falta${cutsRemaining === 1 ? '' : 'n'} ${cutsRemaining}` : 'Premio desbloqueado'}</span>
                </div>
                <button className="loyalty-action" type="button" onClick={openBooking}>
                  Agendar mi siguiente corte <span aria-hidden="true">→</span>
                </button>
              </article>
            </section>

            <section className="next-section">
              <div className="section-heading">
                <div>
                  <span>SEGUIMIENTO DE CITAS</span>
                  <h2>Tu próxima visita</h2>
                </div>
                <button type="button" onClick={() => navigate('citas')}>Ver todas</button>
              </div>

              {requests.length > 0 ? (
                <AppointmentRequestCard request={requests[0]} />
              ) : (
                <div className="empty-appointments">
                  <p>Aún no tienes solicitudes de cita.</p>
                  <button type="button" onClick={openBooking}>Solicitar una cita</button>
                </div>
              )}
            </section>
          </>
        )}

        {activeScreen === 'citas' && (
          <section className="context-section">
            <div className="section-heading">
              <div><span>MIS CITAS</span><h2>Solicitudes de cita</h2></div>
            </div>
            {storageError && <p className="booking-error" role="alert">{storageError}</p>}
            {requests.filter((request) => request.status === 'confirmed').map((request) => (
              <p className="appointment-confirmation" role="status" key={`confirmed-${request.id}`}>
                La barbería aceptó tu cita de {request.serviceName} para el {formatAppointmentDate(request.date)} a las {request.time}.
              </p>
            ))}
            {requests.length > 0 ? (
              <div className="appointment-list">
                {requests.map((request) => (
                  <AppointmentRequestCard request={request} key={request.id} />
                ))}
              </div>
            ) : (
              <div className="empty-appointments">
                <p>No tienes solicitudes guardadas en este dispositivo.</p>
                <span>Al solicitar una cita, aparecerá aquí pendiente de confirmación.</span>
              </div>
            )}
            <button className="wide-action" type="button" onClick={openBooking}>Solicitar una cita</button>
          </section>
        )}

        {activeScreen === 'reservar' && (
          <BookingFlow
            services={services}
            storageError={storageError}
            onCancel={() => navigate(screenBeforeBooking)}
            onComplete={finishBooking}
            onSubmitRequest={addRequest}
          />
        )}

        {activeScreen === 'servicios' && (
          <section className="context-section">
            <div className="section-heading">
              <div><span>MENÚ DE SERVICIOS</span><h2>Elige lo que necesitas</h2></div>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <button className="service-card" type="button" key={service.name}>
                  <div><strong>{service.name}</strong></div>
                  <b>{service.price}</b>
                </button>
              ))}
            </div>
          </section>
        )}

        {activeScreen === 'perfil' && (
          <section className="context-section profile-section">
            <div className="profile-avatar">JJ</div>
            <div>
              <span>CLIENTE</span>
              <h2>Tu perfil de cliente</h2>
              <p>Servicios frecuentes y citas guardadas aparecerán aquí.</p>
            </div>
            <button className="wide-action" type="button">Administrar preferencias</button>
          </section>
        )}

        {activeScreen === 'paquetes' && (
          <section className="context-section">
            <div className="section-heading">
              <div><span>RECOMENDADO</span><h2>Un servicio completo</h2></div>
            </div>
            <article className="package-card">
              <div>
                <span>COMBO · CORTE + BARBA + CEJA</span>
                <h3>Todo tu estilo en una visita</h3>
                <p>Corte, barba y ceja</p>
              </div>
              <strong>$220</strong>
            </article>
            <button className="wide-action" type="button" onClick={openBooking}>Elegir horario</button>
          </section>
        )}

        {activeScreen === 'barberos' && (
          <section className="context-section barber-card">
            <div className="profile-avatar">JJ</div>
            <div>
              <span>BARBERO</span>
              <h2>Jesús Juárez</h2>
              <p>Atención personalizada para que elijas un estilo que se adapte a ti.</p>
            </div>
            <button className="wide-action" type="button" onClick={openBooking}>Consultar horarios</button>
          </section>
        )}

        {activeScreen === 'galeria' && (
          <section className="context-section">
            <div className="section-heading">
              <div><span>INSPIRACIÓN</span><h2>Elige tu próximo look</h2></div>
            </div>
            <div className="gallery-list">
              {services.map((service, index) => (
                <button className={`gallery-card gallery-card-${index + 1}`} type="button" key={service.name} onClick={() => navigate('servicios')}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{service.name}</strong>
                  <small>{service.price}</small>
                </button>
              ))}
            </div>
            <button className="wide-action" type="button" onClick={() => navigate('servicios')}>Ver todos los servicios</button>
          </section>
        )}

        {activeScreen === 'ayuda' && (
          <section className="context-section help-section">
            <div className="section-heading">
              <div><span>PREGUNTAS FRECUENTES</span><h2>Antes de reservar</h2></div>
            </div>
            <details>
              <summary>¿Cómo reservo una cita?</summary>
              <p>Elige un servicio e indica la fecha y hora que prefieres. La barbería confirmará disponibilidad después.</p>
            </details>
            <details>
              <summary>¿Qué servicios puedo elegir?</summary>
              <p>Revisa el menú de servicios para ver duración y precio de cada opción.</p>
            </details>
            <button className="wide-action" type="button" onClick={() => navigate('citas')}>Continuar a mis citas</button>
          </section>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Acciones rápidas">
        <button className={activeScreen === 'inicio' ? 'active' : ''} type="button" aria-label="Inicio" onClick={() => navigate('inicio')}><span>⌂</span><small>Inicio</small></button>
        <button className={activeScreen === 'citas' ? 'active' : ''} type="button" aria-label="Citas" onClick={() => navigate('citas')}><span>◷</span><small>Citas</small></button>
        <button className="nav-reserve" type="button" aria-label="Reservar cita" onClick={openBooking}>+</button>
        <button className={activeScreen === 'servicios' ? 'active' : ''} type="button" aria-label="Servicios" onClick={() => navigate('servicios')}><span>✦</span><small>Servicios</small></button>
        <button className={activeScreen === 'perfil' ? 'active' : ''} type="button" aria-label="Perfil" onClick={() => navigate('perfil')}><span>○</span><small>Perfil</small></button>
      </nav>
    </div>
  )
}

export default App
