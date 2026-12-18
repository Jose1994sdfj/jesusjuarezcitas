import { useState } from 'react'

const STORAGE_KEY = 'jesus-juarez-barber-appointment-requests'

function readStoredRequests() {
  try {
    const storedRequests = window.localStorage.getItem(STORAGE_KEY)
    if (!storedRequests) {
      return { requests: [], error: null }
    }

    const requests = JSON.parse(storedRequests)
    if (!Array.isArray(requests)) {
      throw new TypeError('El formato de solicitudes guardadas no es válido.')
    }

    return { requests, error: null }
  } catch (error) {
    console.error('No se pudieron leer las solicitudes de cita guardadas.', error)
    return {
      requests: [],
      error: 'No se pudieron leer las solicitudes guardadas en este dispositivo.',
    }
  }
}

export default function useAppointmentRequests() {
  const [state, setState] = useState(readStoredRequests)

  function addRequest(details) {
    if (state.error) {
      return false
    }

    const request = {
      ...details,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    const requests = [request, ...state.requests]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests))
    } catch (error) {
      console.error('No se pudo guardar la solicitud de cita.', error)
      setState((current) => ({
        ...current,
        error: 'No se pudo guardar la solicitud en este dispositivo. Inténtalo de nuevo.',
      }))
      return false
    }

    setState({ requests, error: null })
    return true
  }

  return {
    requests: state.requests,
    storageError: state.error,
    addRequest,
  }
}
