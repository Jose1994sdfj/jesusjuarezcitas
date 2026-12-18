import { useId, useState } from 'react'

const steps = ['Elige un servicio', 'Fecha y hora', 'Tus datos', 'Confirma la solicitud']
const bookingDateFormatter = new Intl.DateTimeFormat('es-MX', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})
const bookingMonthFormatter = new Intl.DateTimeFormat('es-MX', {
  month: 'long',
  year: 'numeric',
})

function getLocalDateString() {
  const date = new Date()
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
  return date.toISOString().slice(0, 10)
}

function formatBookingDate(value) {
  return bookingDateFormatter.format(new Date(`${value}T00:00:00`))
}

function dateToValue(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function BookingFlow({ services, storageError, onCancel, onComplete, onSubmitRequest }) {
  const formId = useId()
  const [step, setStep] = useState(0)
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false)
  const [draft, setDraft] = useState({
    serviceName: '',
    price: '',
    date: '',
    time: '',
    customerName: '',
    customerEmail: '',
  })
  const selectedService = services.find((service) => service.name === draft.serviceName)
  const todayValue = getLocalDateString()
  const today = new Date(`${todayValue}T00:00:00`)
  const year = visibleMonth.getFullYear()
  const month = visibleMonth.getMonth()
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const calendarDays = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]
  while (calendarDays.length % 7 !== 0) calendarDays.push(null)
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth()
  const timeSlots = Array.from({ length: 8 }, (_, index) => `${String(index + 12).padStart(2, '0')}:00`)

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function selectDate(dateValue) {
    setDraft((current) => ({ ...current, date: dateValue, time: '' }))
    setIsTimePickerOpen(true)
  }

  function handleRequestSubmit() {
    const saved = onSubmitRequest(draft)
    if (saved) {
      onComplete()
    }
  }

  return (
    <section className="booking-flow context-section">
      <div className="booking-heading">
        <div>
          <span>RESERVA TU VISITA</span>
          <h1>{steps[step]}</h1>
          <p>Paso {step + 1} de {steps.length}</p>
        </div>
        <button className="booking-cancel" type="button" onClick={onCancel}>Cancelar</button>
      </div>

      <div className="booking-progress" aria-hidden="true">
        <span style={{ width: `${((step + 1) / steps.length) * 100}%` }}></span>
      </div>

      {step === 0 && (
        <div className="booking-step">
          <p className="booking-hint">Selecciona el servicio que quieres reservar.</p>
          <div className="booking-service-list">
            {services.map((service) => (
              <button
                className={`booking-service-option ${draft.serviceName === service.name ? 'selected' : ''}`}
                type="button"
                key={service.name}
                aria-pressed={draft.serviceName === service.name}
                onClick={() => setDraft((current) => ({
                  ...current,
                  serviceName: service.name,
                  price: service.price,
                }))}
              >
                <strong>{service.name}</strong>
                <b>{service.price}</b>
              </button>
            ))}
          </div>
          <button className="wide-action" type="button" disabled={!draft.serviceName} onClick={() => setStep(1)}>
            Continuar con fecha y hora
          </button>
        </div>
      )}

      {step === 1 && (
        <form className="booking-step booking-form" onSubmit={(event) => {
          event.preventDefault()
          setStep(2)
        }}>
          <p className="booking-hint">Selecciona en el calendario cuándo te gustaría venir y elige una hora preferida.</p>
          <div className="booking-calendar">
            <div className="calendar-heading">
              <button
                type="button"
                aria-label="Mes anterior"
                disabled={isCurrentMonth}
                onClick={() => setVisibleMonth(new Date(year, month - 1, 1))}
              >‹</button>
              <strong>{bookingMonthFormatter.format(visibleMonth)}</strong>
              <button
                type="button"
                aria-label="Mes siguiente"
                onClick={() => setVisibleMonth(new Date(year, month + 1, 1))}
              >›</button>
            </div>
            <div className="calendar-grid calendar-weekdays" aria-hidden="true">
              {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => <span key={day}>{day}</span>)}
            </div>
            <div className="calendar-grid">
              {calendarDays.map((day, index) => {
                if (!day) return <span className="calendar-empty" key={`empty-${index}`}></span>
                const dateValue = dateToValue(year, month, day)
                const isSunday = new Date(year, month, day).getDay() === 0
                const isUnavailable = dateValue < todayValue || isSunday
                const isSelected = draft.date === dateValue

                return (
                  <button
                    className={`calendar-day ${isSelected ? 'selected' : ''} ${dateValue === todayValue ? 'today' : ''}`}
                    type="button"
                    key={dateValue}
                    disabled={isUnavailable}
                    aria-label={formatBookingDate(dateValue)}
                    aria-pressed={isSelected}
                    onClick={() => selectDate(dateValue)}
                  >
                    {day}
                  </button>
                )
              })}
            </div>
          </div>
          <p className="selected-date">
            {draft.date ? `Fecha seleccionada: ${formatBookingDate(draft.date)}` : 'Selecciona una fecha'}
          </p>
          <p className="calendar-hours-note">Atención: lunes a sábado, de 12:00 a 20:00. Domingo cerrado.</p>
          <label htmlFor={`${formId}-time-trigger`}>Hora preferida</label>
          <button
            id={`${formId}-time-trigger`}
            className="time-picker-trigger"
            type="button"
            disabled={!draft.date}
            aria-expanded={isTimePickerOpen}
            aria-controls={`${formId}-time-options`}
            onClick={() => setIsTimePickerOpen((open) => !open)}
          >
            {draft.time || 'Seleccionar hora'}
            <span aria-hidden="true">{isTimePickerOpen ? '−' : '+'}</span>
          </button>
          {isTimePickerOpen && draft.date && (
            <div className="time-picker-panel" id={`${formId}-time-options`}>
              <span>Horas de preferencia · formato 24 horas</span>
              <div className="time-slot-grid">
                {timeSlots.map((time) => (
                  <button
                    className={draft.time === time ? 'selected' : ''}
                    type="button"
                    key={time}
                    aria-pressed={draft.time === time}
                    onClick={() => {
                      updateDraft('time', time)
                      setIsTimePickerOpen(false)
                    }}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}
          <p className="booking-hint">La hora elegida es una preferencia. La barbería confirmará disponibilidad después.</p>
          <div className="booking-actions">
            <button className="booking-back" type="button" onClick={() => setStep(0)}>Volver</button>
            <button className="wide-action" type="submit" disabled={!draft.date || !draft.time}>Continuar</button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form className="booking-step booking-form" onSubmit={(event) => {
          event.preventDefault()
          setStep(3)
        }}>
          <p className="booking-hint">Déjanos tus datos para que podamos dar seguimiento a tu solicitud.</p>
          <label htmlFor={`${formId}-name`}>Nombre completo</label>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="name"
            required
            value={draft.customerName}
            onChange={(event) => updateDraft('customerName', event.target.value)}
          />
          <label htmlFor={`${formId}-email`}>Correo electrónico</label>
          <input
            id={`${formId}-email`}
            type="email"
            autoComplete="email"
            required
            value={draft.customerEmail}
            onChange={(event) => updateDraft('customerEmail', event.target.value)}
          />
          <div className="booking-actions">
            <button className="booking-back" type="button" onClick={() => setStep(1)}>Volver</button>
            <button className="wide-action" type="submit">Revisar solicitud</button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="booking-step">
          <dl className="booking-summary">
            <div><dt>Servicio</dt><dd>{selectedService?.name}</dd></div>
            <div><dt>Precio</dt><dd>{selectedService?.price}</dd></div>
            <div><dt>Fecha preferida</dt><dd>{formatBookingDate(draft.date)}</dd></div>
            <div><dt>Hora preferida</dt><dd>{draft.time}</dd></div>
            <div><dt>Nombre</dt><dd>{draft.customerName}</dd></div>
            <div><dt>Correo</dt><dd>{draft.customerEmail}</dd></div>
          </dl>
          <p className="booking-notice">
            La solicitud quedará pendiente. La fecha y hora no se confirman hasta que la barbería revise la disponibilidad.
            Se guardará solo en este dispositivo y aún no se enviará al negocio.
          </p>
          {storageError && <p className="booking-error" role="alert">{storageError}</p>}
          <div className="booking-actions">
            <button className="booking-back" type="button" onClick={() => setStep(2)}>Volver</button>
            <button className="wide-action" type="button" onClick={handleRequestSubmit}>Guardar solicitud</button>
          </div>
        </div>
      )}
    </section>
  )
}

export default BookingFlow
