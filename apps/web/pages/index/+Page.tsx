import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  API_BASE_URL,
  createDevice,
  deviceCategories,
  listDevices,
  updateDevice,
  updateDeviceStatus
} from '../../src/devices/api'
import type {
  Device,
  DeviceCategory,
  DeviceInput,
  DeviceStatus,
  DeviceStatusInput,
  ManualDeviceStatus
} from '../../src/devices/api'

type StatusFilter = DeviceStatus | 'all'
type ActivePanel =
  | { kind: 'create' }
  | { kind: 'edit'; device: Device }
  | { kind: 'status'; device: Device }
  | null
type SaveVariables =
  | { kind: 'create'; input: DeviceInput }
  | { kind: 'update'; id: string; input: DeviceInput }
type StatusVariables = { id: string; input: DeviceStatusInput }

const deviceQueryKey = ['devices'] as const
const filterOptions: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All devices' },
  { id: 'available', label: 'Available' },
  { id: 'loaned', label: 'On loan' },
  { id: 'unavailable', label: 'Unavailable' }
]
const statusLabels: Record<DeviceStatus, string> = {
  available: 'Available',
  loaned: 'On loan',
  unavailable: 'Unavailable'
}

function StatusBadge({ status }: { status: DeviceStatus }) {
  const classes: Record<DeviceStatus, string> = {
    available: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
    loaned: 'bg-blue-50 text-blue-700 ring-blue-600/15',
    unavailable: 'bg-amber-50 text-amber-800 ring-amber-600/20'
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${classes[status]}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {statusLabels[status]}
    </span>
  )
}

function MetricCard({ label, value, accent }: { label: string; value: number | string; accent: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/[0.02]">
      <div className="flex items-center justify-between gap-3">
        <dt className="text-sm font-medium text-slate-500">{label}</dt>
        <span className={`size-2.5 rounded-full ${accent}`} aria-hidden="true" />
      </div>
      <dd className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">{value}</dd>
      <p className="mt-1 text-xs text-slate-500">from the device API</p>
    </div>
  )
}

function ApiNotice({ isLoading, error, onRetry }: { isLoading: boolean; error: Error | null; onRetry: () => void }) {
  if (isLoading) {
    return (
      <div role="status" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
        <span className="size-2 animate-pulse rounded-full bg-indigo-500" aria-hidden="true" />
        Connecting to the device API…
      </div>
    )
  }

  if (error) {
    return (
      <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <p className="text-sm font-semibold text-rose-950">Could not load the device inventory</p>
          <p className="mt-1 break-words text-xs leading-5 text-rose-900/80">{error.message}</p>
          <p className="mt-1 text-xs text-rose-900/70">API base URL: <code>{API_BASE_URL}</code></p>
        </div>
        <button type="button" onClick={onRetry} className="h-9 shrink-0 rounded-lg border border-rose-200 bg-white px-3 text-xs font-semibold text-rose-800 hover:bg-rose-100">Retry</button>
      </div>
    )
  }

  return (
    <div role="status" className="flex items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50/70 px-4 py-3 text-xs font-medium text-emerald-800">
      <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
      Inventory loaded from the device API
    </div>
  )
}

function FormError({ error }: { error: Error | null }) {
  if (!error) return null
  return <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">{error.message}</p>
}

function DeviceEditorPanel({
  device,
  isPending,
  error,
  onCancel,
  onSave
}: {
  device: Device | null
  isPending: boolean
  error: Error | null
  onCancel: () => void
  onSave: (input: DeviceInput) => void
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [category, setCategory] = useState<DeviceCategory>(device?.category ?? deviceCategories[0])
  const [brandModel, setBrandModel] = useState(device?.brandModel ?? '')

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSave({ category, brandModel: brandModel.trim() })
  }

  return (
    <section aria-labelledby="device-editor-title" className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm shadow-slate-950/[0.02] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-600">{device ? 'Device details' : 'New inventory item'}</p>
          <h2 ref={headingRef} tabIndex={-1} id="device-editor-title" className="mt-1 text-lg font-semibold text-slate-900 outline-none">{device ? 'Edit device' : 'Add device'}</h2>
          <p className="mt-1 text-sm text-slate-500">Asset tags are generated by the API and cannot be changed.</p>
        </div>
        <button type="button" onClick={onCancel} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800">Close</button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {device ? (
          <label className="block max-w-sm">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Asset tag</span>
            <input readOnly value={device.assetTag} className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-600" />
          </label>
        ) : (
          <div className="max-w-sm rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-2.5">
            <p className="text-xs font-medium text-slate-600">Asset tag</p>
            <p className="mt-1 text-sm text-slate-500">Generated automatically when the device is saved.</p>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Category</span>
            <select value={category} onChange={(event) => setCategory(event.currentTarget.value as DeviceCategory)} className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100">
              {deviceCategories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Brand and model</span>
            <input required value={brandModel} onChange={(event) => setBrandModel(event.currentTarget.value)} autoComplete="off" placeholder="e.g. Dell Latitude 5450" className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none placeholder:text-slate-500 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100" />
          </label>
        </div>

        <FormError error={error} />
        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
          <button type="button" onClick={onCancel} className="h-10 rounded-xl px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
          <button type="submit" disabled={isPending || !brandModel.trim()} className="h-10 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">
            {isPending ? 'Saving…' : device ? 'Save changes' : 'Create device'}
          </button>
        </div>
      </form>
    </section>
  )
}

function DeviceStatusPanel({
  device,
  isPending,
  error,
  onCancel,
  onSave
}: {
  device: Device
  isPending: boolean
  error: Error | null
  onCancel: () => void
  onSave: (input: DeviceStatusInput) => void
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [status, setStatus] = useState<ManualDeviceStatus>(device.status === 'unavailable' ? 'unavailable' : 'available')
  const [note, setNote] = useState(device.unavailableNote ?? '')

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSave({
      status,
      unavailableNote: status === 'unavailable' ? note.trim() || null : null
    })
  }

  return (
    <section aria-labelledby="status-editor-title" className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm shadow-slate-950/[0.02] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-600">{device.assetTag}</p>
          <h2 ref={headingRef} tabIndex={-1} id="status-editor-title" className="mt-1 text-lg font-semibold text-slate-900 outline-none">Change device status</h2>
          <p className="mt-1 text-sm text-slate-500">{device.brandModel} · Manual changes are only available for non-loaned devices.</p>
        </div>
        <button type="button" onClick={onCancel} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800">Close</button>
      </div>

      <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
        <label className="block max-w-sm">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">New status</span>
          <select value={status} onChange={(event) => setStatus(event.currentTarget.value as ManualDeviceStatus)} className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100">
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </label>
        {status === 'unavailable' && (
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Unavailable note <span className="font-normal text-slate-400">(optional)</span></span>
            <textarea value={note} onChange={(event) => setNote(event.currentTarget.value)} rows={2} className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-500 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100" placeholder="Add a short reason or service note" />
          </label>
        )}
        {status === 'available' && device.unavailableNote && (
          <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600">Returning this device to available clears its unavailable note.</p>
        )}
        <FormError error={error} />
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button type="button" onClick={onCancel} className="h-10 rounded-xl px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
          <button type="submit" disabled={isPending || status === device.status && (status !== 'unavailable' || note.trim() === (device.unavailableNote ?? ''))} className="h-10 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">
            {isPending ? 'Saving…' : 'Save status'}
          </button>
        </div>
      </form>
    </section>
  )
}

export function Page() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [panel, setPanel] = useState<ActivePanel>(null)
  const panelTriggerRef = useRef<HTMLButtonElement | null>(null)
  const wasPanelOpenRef = useRef(false)
  const queryClient = useQueryClient()
  const deviceQuery = useQuery({ queryKey: deviceQueryKey, queryFn: listDevices })
  const devices = deviceQuery.data ?? []

  useEffect(() => {
    if (panel) {
      wasPanelOpenRef.current = true
      return
    }
    if (wasPanelOpenRef.current) {
      panelTriggerRef.current?.focus()
      wasPanelOpenRef.current = false
    }
  }, [panel])

  const saveMutation = useMutation<void, Error, SaveVariables>({
    mutationFn: async (variables) => {
      if (variables.kind === 'create') return createDevice(variables.input)
      return updateDevice(variables.id, variables.input)
    },
    onSuccess: async () => {
      setPanel(null)
      await queryClient.invalidateQueries({ queryKey: deviceQueryKey })
    }
  })

  const statusMutation = useMutation<void, Error, StatusVariables>({
    mutationFn: ({ id, input }) => updateDeviceStatus(id, input),
    onSuccess: async () => {
      setPanel(null)
      await queryClient.invalidateQueries({ queryKey: deviceQueryKey })
    }
  })

  const counts = useMemo(() => ({
    all: devices.length,
    available: devices.filter((device) => device.status === 'available').length,
    loaned: devices.filter((device) => device.status === 'loaned').length,
    unavailable: devices.filter((device) => device.status === 'unavailable').length
  }), [devices])

  const visibleDevices = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return devices.filter((device) => {
      const matchesStatus = statusFilter === 'all' || device.status === statusFilter
      const searchableText = `${device.assetTag} ${device.brandModel} ${device.category}`.toLowerCase()
      return matchesStatus && searchableText.includes(normalizedSearch)
    })
  }, [devices, search, statusFilter])

  const isDataUnavailable = deviceQuery.data === undefined
  const metrics = [
    { label: 'Total devices', value: isDataUnavailable ? '—' : counts.all, accent: 'bg-indigo-500' },
    { label: 'Available', value: isDataUnavailable ? '—' : counts.available, accent: 'bg-emerald-500' },
    { label: 'On loan', value: isDataUnavailable ? '—' : counts.loaned, accent: 'bg-blue-500' },
    { label: 'Unavailable', value: isDataUnavailable ? '—' : counts.unavailable, accent: 'bg-amber-500' }
  ]
  const filterCounts: Record<StatusFilter, string> = {
    all: isDataUnavailable ? '—' : String(counts.all),
    available: isDataUnavailable ? '—' : String(counts.available),
    loaned: isDataUnavailable ? '—' : String(counts.loaned),
    unavailable: isDataUnavailable ? '—' : String(counts.unavailable)
  }

  function openPanel(nextPanel: ActivePanel, trigger: HTMLButtonElement) {
    saveMutation.reset()
    statusMutation.reset()
    panelTriggerRef.current = trigger
    setPanel(nextPanel)
  }

  function saveDevice(input: DeviceInput) {
    if (panel?.kind === 'edit') {
      saveMutation.mutate({ kind: 'update', id: panel.device.id, input })
    } else {
      saveMutation.mutate({ kind: 'create', input })
    }
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">Inventory / Overview</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-[34px]">Device inventory</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Browse equipment and maintain the device details and availability recorded by the local API.</p>
        </div>
        <button type="button" onClick={(event) => openPanel({ kind: 'create' }, event.currentTarget)} className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700 sm:self-auto">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          Add device
        </button>
      </div>

      <ApiNotice isLoading={deviceQuery.isPending} error={deviceQuery.error ?? null} onRetry={() => { void deviceQuery.refetch() }} />

      <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
      </dl>

      {panel?.kind === 'create' && (
        <DeviceEditorPanel
          key="create-device"
          device={null}
          isPending={saveMutation.isPending}
          error={saveMutation.error}
          onCancel={() => setPanel(null)}
          onSave={(input) => saveMutation.mutate({ kind: 'create', input })}
        />
      )}
      {panel?.kind === 'edit' && (
        <DeviceEditorPanel
          key={panel.device.id}
          device={panel.device}
          isPending={saveMutation.isPending}
          error={saveMutation.error}
          onCancel={() => setPanel(null)}
          onSave={saveDevice}
        />
      )}
      {panel?.kind === 'status' && (
        <DeviceStatusPanel
          key={panel.device.id}
          device={panel.device}
          isPending={statusMutation.isPending}
          error={statusMutation.error}
          onCancel={() => setPanel(null)}
          onSave={(input) => statusMutation.mutate({ id: panel.device.id, input })}
        />
      )}

      <section aria-labelledby="device-list-title" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-950/[0.02]">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 id="device-list-title" className="text-base font-semibold text-slate-900">Devices</h2>
            <p className="mt-1 text-xs text-slate-500">Inventory records returned by the API.</p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">Search devices</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400">
              <circle cx="8.75" cy="8.75" r="5.75" stroke="currentColor" strokeWidth="1.5" />
              <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
              <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search tag, model, category"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none placeholder:text-slate-500 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            />
          </label>
        </div>

        <div className="border-b border-slate-200 px-4 sm:px-6">
          <div className="flex gap-5 overflow-x-auto" role="group" aria-label="Filter devices by status">
            {filterOptions.map((filter) => {
              const isSelected = statusFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setStatusFilter(filter.id)}
                  className={`relative inline-flex shrink-0 items-center gap-2 py-3 text-sm font-medium transition ${isSelected ? 'text-indigo-700' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  {filter.label}
                  <span className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${isSelected ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
                    {filterCounts[filter.id]}
                  </span>
                  {isSelected && <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-indigo-600" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead className="bg-slate-50/80">
              <tr className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                <th scope="col" className="px-6 py-3.5">Device</th>
                <th scope="col" className="px-4 py-3.5">Category</th>
                <th scope="col" className="px-4 py-3.5">Status</th>
                <th scope="col" className="px-4 py-3.5">Unavailable note</th>
                <th scope="col" className="px-4 py-3.5"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleDevices.map((device) => (
                <tr key={device.id} className="transition-colors hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-[10px] font-bold tracking-wide text-slate-500">{device.category.slice(0, 2).toUpperCase()}</span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-slate-800">{device.brandModel}</span>
                        <span className="mt-1 block font-mono text-[11px] text-slate-500">{device.assetTag}</span>
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">{device.category}</td>
                  <td className="px-4 py-4"><StatusBadge status={device.status} /></td>
                  <td className="max-w-56 px-4 py-4 text-xs text-slate-500">{device.status === 'unavailable' ? device.unavailableNote ?? 'No note' : <span className="text-slate-300">—</span>}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button type="button" aria-label={`Edit ${device.assetTag}`} onClick={(event) => openPanel({ kind: 'edit', device }, event.currentTarget)} className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50">Edit</button>
                      {device.status === 'loaned' ? (
                        <a href="/loans" aria-label={`Manage loan for ${device.assetTag}`} className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50">Manage loan</a>
                      ) : (
                        <button type="button" aria-label={`Change status for ${device.assetTag}`} onClick={(event) => openPanel({ kind: 'status', device }, event.currentTarget)} className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900">Change status</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!deviceQuery.isPending && deviceQuery.isError && devices.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-14 text-center text-sm text-slate-500">Start the API or check the local API URL to load inventory.</td></tr>
              )}
              {!deviceQuery.isPending && !deviceQuery.isError && visibleDevices.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-14 text-center">
                    <p className="text-sm font-semibold text-slate-700">{devices.length === 0 ? 'No devices yet' : 'No devices match'}</p>
                    <p className="mt-1 text-xs text-slate-500">{devices.length === 0 ? 'Add a device to begin building the inventory.' : 'Try another search or status filter.'}</p>
                  </td>
                </tr>
              )}
              {deviceQuery.isPending && (
                <tr><td colSpan={5} className="px-6 py-14 text-center text-sm text-slate-500">Loading inventory…</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-1 border-t border-slate-100 px-6 py-3.5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>{deviceQuery.isPending || deviceQuery.isError ? 'Inventory unavailable' : `Showing ${visibleDevices.length} of ${devices.length} devices`}</span>
          {deviceQuery.isFetching && <span>Refreshing inventory…</span>}
        </div>
      </section>
    </div>
  )
}
