import { API_BASE_URL } from '../devices/api'

export type Employee = {
  id: string
  displayName: string
  department: string
  role: string
}

export type ActiveLoan = {
  id: string
  deviceId: string
  borrowerId: string
  operatorId: string
  checkedOutAt: string
}

export type CreateLoanInput = Pick<ActiveLoan, 'deviceId' | 'borrowerId' | 'operatorId'>
export type ReturnLoanInput = {
  operatorId: string
  status: 'available' | 'unavailable'
  unavailableNote: string | null
}

// Keep the agreed employee and loan routes plus their payload mapping at this integration seam.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

async function errorMessage(response: Response): Promise<string> {
  const bodyText = await response.text()
  if (!bodyText) return `The loan API returned ${response.status}.`

  try {
    const body: unknown = JSON.parse(bodyText)
    if (typeof body === 'string') return body
    if (isRecord(body)) {
      if (typeof body.message === 'string') return body.message
      if (typeof body.error === 'string') return body.error
      if (isRecord(body.error) && typeof body.error.message === 'string') return body.error.message
    }
  } catch {
    return bodyText
  }

  return bodyText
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
    throw new Error(`Could not reach the loan API at ${API_BASE_URL}.${detail}`, { cause: error })
  }

  if (!response.ok) throw new Error(await errorMessage(response))
  return response
}

function collection(payload: unknown, key: string, resource: string): unknown[] {
  const records = Array.isArray(payload)
    ? payload
    : isRecord(payload) && Array.isArray(payload[key])
      ? payload[key]
      : null

  if (!records) throw new Error(`The ${resource} API response must be an array or an object with a ${key} array.`)
  return records
}

function parseEmployee(value: unknown): Employee {
  if (
    !isRecord(value) ||
    typeof value.id !== 'string' ||
    typeof value.displayName !== 'string' ||
    typeof value.department !== 'string' ||
    typeof value.role !== 'string'
  ) {
    throw new Error('The employee API returned a record that does not match the employee contract.')
  }

  return {
    id: value.id,
    displayName: value.displayName,
    department: value.department,
    role: value.role
  }
}

function parseActiveLoan(value: unknown): ActiveLoan {
  if (
    !isRecord(value) ||
    typeof value.id !== 'string' ||
    typeof value.deviceId !== 'string' ||
    typeof value.borrowerId !== 'string' ||
    typeof value.operatorId !== 'string' ||
    typeof value.checkedOutAt !== 'string' ||
    Number.isNaN(Date.parse(value.checkedOutAt))
  ) {
    throw new Error('The loan API returned a record that does not match the active loan contract.')
  }

  return {
    id: value.id,
    deviceId: value.deviceId,
    borrowerId: value.borrowerId,
    operatorId: value.operatorId,
    checkedOutAt: value.checkedOutAt
  }
}

export async function listEmployees(): Promise<Employee[]> {
  const response = await request('/api/employees')
  return collection(await response.json(), 'employees', 'employee').map(parseEmployee)
}

export async function listActiveLoans(): Promise<ActiveLoan[]> {
  const response = await request('/api/loans/active')
  return collection(await response.json(), 'loans', 'active loan').map(parseActiveLoan)
}

export async function createLoan(input: CreateLoanInput): Promise<void> {
  await request('/api/loans', { method: 'POST', body: JSON.stringify(input) })
}

export async function returnLoan(id: string, input: ReturnLoanInput): Promise<void> {
  await request(`/api/loans/${encodeURIComponent(id)}/return`, {
    method: 'POST',
    body: JSON.stringify(input)
  })
}
