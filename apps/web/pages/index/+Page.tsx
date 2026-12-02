import { useMemo, useState } from 'react'

type DeviceStatus = 'available' | 'loaned' | 'unavailable'
type StatusFilter = DeviceStatus | 'all'

type Device = {
  assetTag: string
  model: string
  brand: string
  category: string
  categoryMark: string
  status: DeviceStatus
  note?: string
}

// Temporary presentation data for the Week 1 layout. Replace it with API data during integration.
const sampleDevices: Device[] = [
  { assetTag: 'DEV-0001', model: 'MacBook Pro 14-inch', brand: 'Apple · M3', category: 'Laptop', categoryMark: 'LP', status: 'available' },
  { assetTag: 'DEV-0002', model: 'UltraSharp U2723QE', brand: 'Dell', category: 'Monitor', categoryMark: 'MN', status: 'available' },
  { assetTag: 'DEV-0003', model: 'iPhone 15', brand: 'Apple', category: 'Mobile phone', categoryMark: 'PH', status: 'loaned' },
  { assetTag: 'DEV-0004', model: 'iPad Air 11-inch', brand: 'Apple · M2', category: 'Tablet', categoryMark: 'TB', status: 'unavailable', note: 'Screen inspection' },
  { assetTag: 'DEV-0005', model: 'Zone Wireless 2', brand: 'Logitech', category: 'Headset', categoryMark: 'HS', status: 'available' }
]

const statusLabels: Record<DeviceStatus, string> = {
  available: 'Available',
  loaned: 'On loan',
  unavailable: 'Unavailable'
}

const filters: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All devices' },
  { id: 'available', label: 'Available' },
  { id: 'loaned', label: 'On loan' },
  { id: 'unavailable', label: 'Unavailable' }
]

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

function MetricCard({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/[0.02]">
      <div className="flex items-center justify-between gap-3">
        <dt className="text-sm font-medium text-slate-500">{label}</dt>
        <span className={`size-2.5 rounded-full ${accent}`} aria-hidden="true" />
      </div>
      <dd className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">{value}</dd>
      <p className="mt-1 text-xs text-slate-500">temporary sample</p>
    </div>
  )
}

export function Page() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const counts = useMemo(() => ({
    all: sampleDevices.length,
    available: sampleDevices.filter((device) => device.status === 'available').length,
    loaned: sampleDevices.filter((device) => device.status === 'loaned').length,
    unavailable: sampleDevices.filter((device) => device.status === 'unavailable').length
  }), [])

  const visibleDevices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return sampleDevices.filter((device) => {
      const matchesStatus = statusFilter === 'all' || device.status === statusFilter
      const searchableText = `${device.assetTag} ${device.model} ${device.brand} ${device.category}`.toLowerCase()
      return matchesStatus && searchableText.includes(normalizedQuery)
    })
  }, [query, statusFilter])

  const metrics: { label: string; value: number; accent: string }[] = [
    { label: 'Sample devices', value: counts.all, accent: 'bg-indigo-500' },
    { label: 'Available', value: counts.available, accent: 'bg-emerald-500' },
    { label: 'On loan', value: counts.loaned, accent: 'bg-blue-500' },
    { label: 'Unavailable', value: counts.unavailable, accent: 'bg-amber-500' }
  ]

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">Inventory / Overview</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-[34px]">Device inventory</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">A clear view of equipment available to the team and devices that need attention.</p>
        </div>
        <button
          type="button"
          disabled
          title="Device creation is planned for Week 2"
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          Add device
        </button>
      </div>

      <aside aria-label="Preview data notice" className="flex gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 sm:items-center sm:px-5">
        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-white text-indigo-600 ring-1 ring-indigo-100 sm:mt-0">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
            <path d="M10 6.25v4.5M10 13.75h.01M10 2.75l7.25 13.5H2.75L10 2.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <p className="text-sm font-semibold text-indigo-950">Week 1 layout preview</p>
          <p className="mt-0.5 text-xs leading-5 text-indigo-900/75">These five sample rows are temporary presentation data. They are not connected to the API or saved inventory.</p>
        </div>
      </aside>

      <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
      </dl>

      <section aria-labelledby="device-list-title" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-950/[0.02]">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 id="device-list-title" className="text-base font-semibold text-slate-900">Devices</h2>
            <p className="mt-1 text-xs text-slate-500">Browse the sample inventory by model, tag, or status.</p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">Search sample devices</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400">
              <circle cx="8.75" cy="8.75" r="5.75" stroke="currentColor" strokeWidth="1.5" />
              <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="Search tag, model, category"
              className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            />
          </label>
        </div>

        <div className="border-b border-slate-200 px-4 sm:px-6">
          <div className="flex gap-5 overflow-x-auto" role="group" aria-label="Filter sample devices by status">
            {filters.map((filter) => {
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
                    {counts[filter.id]}
                  </span>
                  {isSelected && <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-indigo-600" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead className="bg-slate-50/80">
              <tr className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                <th scope="col" className="px-6 py-3.5">Device</th>
                <th scope="col" className="px-4 py-3.5">Category</th>
                <th scope="col" className="px-4 py-3.5">Status</th>
                <th scope="col" className="px-4 py-3.5">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleDevices.map((device) => (
                <tr key={device.assetTag} className="transition-colors hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-[10px] font-bold tracking-wide text-slate-500">{device.categoryMark}</span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-slate-800">{device.model}</span>
                        <span className="mt-1 block text-xs text-slate-500">{device.brand} <span className="px-1 text-slate-300">·</span> <span className="font-mono text-[11px]">{device.assetTag}</span></span>
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">{device.category}</td>
                  <td className="px-4 py-4"><StatusBadge status={device.status} /></td>
                  <td className="px-4 py-4 text-xs text-slate-500">{device.note ?? <span className="text-slate-300">—</span>}</td>
                </tr>
              ))}
              {visibleDevices.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-14 text-center">
                    <p className="text-sm font-semibold text-slate-700">No sample devices match</p>
                    <p className="mt-1 text-xs text-slate-500">Try another search or status filter.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-1 border-t border-slate-100 px-6 py-3.5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Showing {visibleDevices.length} of {counts.all} temporary sample devices</span>
          <span>Search and filters only affect this preview.</span>
        </div>
      </section>
    </div>
  )
}
