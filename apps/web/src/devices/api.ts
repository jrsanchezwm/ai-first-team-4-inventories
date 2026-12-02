export const deviceCategories = [
  'Laptop',
  'Monitor',
  'Mobile phone',
  'Tablet',
  'Docking station',
  'Headset'
] as const

export type DeviceCategory = (typeof deviceCategories)[number]
export type DeviceStatus = 'available' | 'loaned' | 'unavailable'
export type ManualDeviceStatus = Exclude<DeviceStatus, 'loaned'>

export type Device = {
  id: string
  assetTag: string
  category: DeviceCategory
  brandModel: string
  status: DeviceStatus
  unavailableNote: string | null
}

export type DeviceInput = Pick<Device, 'category' | 'brandModel'>
export type DeviceStatusInput = {
  status: ManualDeviceStatus
  unavailableNote: string | null
}

// Week 2 assumes these REST routes; keep them here as the single web/API integration seam.
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001').replace(/\/$/, '')

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isDeviceCategory(value: unknown): value is DeviceCategory {
  return typeof value === 'string' && deviceCategories.some((category) => category === value)
}

function isDeviceStatus(value: unknown): value is DeviceStatus {
  return value === 'available' || value === 'loaned' || value === 'unavailable'
}

function parseDevice(value: unknown): Device {
  if (!isRecord(value)) throw new Error('The device API returned an invalid device record.')

  const { id, assetTag, category, brandModel, status, unavailableNote } = value
  if (
    typeof id !== 'string' ||
    typeof assetTag !== 'string' ||
    !isDeviceCategory(category) ||
    typeof brandModel !== 'string' ||
    !isDeviceStatus(status) ||
    (unavailableNote !== undefined && unavailableNote !== null && typeof unavailableNote !== 'string')
  ) {
    throw new Error('The device API returned a record that does not match the device contract.')
  }

  return {
    id,
    assetTag,
    category,
    brandModel,
    status,
    unavailableNote: typeof unavailableNote === 'string' ? unavailableNote : null
  }
}

async function readErrorMessage(response: Response): Promise<string> {
  const responseText = await response.text()
  if (!responseText) return `The device API returned ${response.status}.`

  try {
    const body: unknown = JSON.parse(responseText)
    if (typeof body === 'string') return body
    if (isRecord(body)) {
      if (typeof body.message === 'string') return body.message
      if (typeof body.error === 'string') return body.error
      if (isRecord(body.error) && typeof body.error.message === 'string') return body.error.message
    }
  } catch {
    return responseText
  }

  return responseText
}

async function request(path: string, init?: RequestInit): Promise<Response> {
  const headers = new Headers(init?.headers)
  headers.set('Accept', 'application/json')
  if (init?.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers })
  } catch (error) {
    const detail = error instanceof Error ? ` ${error.message}` : ''
    throw new Error(`Could not reach the device API at ${API_BASE_URL}.${detail}`, { cause: error })
  }

  if (!response.ok) throw new Error(await readErrorMessage(response))
  return response
}

export async function listDevices(): Promise<Device[]> {
  const response = await request('/api/devices')
  const payload: unknown = await response.json()
  const records = Array.isArray(payload)
    ? payload
    : isRecord(payload) && Array.isArray(payload.devices)
      ? payload.devices
      : null

  if (!records) throw new Error('The device API response must be an array or an object with a devices array.')
  return records.map(parseDevice)
}

export async function createDevice(input: DeviceInput): Promise<void> {
  await request('/api/devices', { method: 'POST', body: JSON.stringify(input) })
}

export async function updateDevice(id: string, input: DeviceInput): Promise<void> {
  await request(`/api/devices/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(input) })
}

export async function updateDeviceStatus(id: string, input: DeviceStatusInput): Promise<void> {
  await request(`/api/devices/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: JSON.stringify(input) })
}
