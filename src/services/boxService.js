import { DESTINATIONS } from '../constants/destinations'

const STORAGE_KEY =
  import.meta.env.VITE_BOXES_STORAGE_KEY ?? 'shipping_boxes_store'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api/boxes'

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))

const withEndpoint = (path) => `${API_BASE}${path}`

const readFromStorage = () => {
  if (typeof window === 'undefined') return []
  const raw = window.localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

const writeToStorage = (records) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
}

const calculateShippingCost = (weight, destination) =>
  weight * DESTINATIONS[destination].multiplier

export const boxService = {
  listEndpoint: withEndpoint('/list'),
  saveEndpoint: withEndpoint('/save'),

  async fetchBoxes() {
    await delay()
    return readFromStorage()
  },

  async saveBox(payload) {
    await delay()

    const record = {
      ...payload,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      shippingCost: calculateShippingCost(payload.weight, payload.destination),
    }

    const updated = [...readFromStorage(), record]
    writeToStorage(updated)

    return record
  },
}

