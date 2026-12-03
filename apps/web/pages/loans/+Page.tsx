import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { API_BASE_URL, listDevices } from '../../src/devices/api'
import type { Device } from '../../src/devices/api'
import {
  createLoan,
  listActiveLoans,
  listEmployees,
  returnLoan
} from '../../src/loans/api'
import type { ActiveLoan, CreateLoanInput, Employee, ReturnLoanInput } from '../../src/loans/api'

const devicesKey = ['devices'] as const
const employeesKey = ['employees'] as const
const activeLoansKey = ['active-loans'] as const

function isLoanOperator(employee: Employee) {
  return employee.department.toLowerCase() === 'it & security' && employee.role.toLowerCase() === 'admin'
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value))
}

function QueryError({ title, error, onRetry }: { title: string; error: Error; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-rose-950">{title}</p>
        <p className="mt-1 break-words text-xs leading-5 text-rose-900/80">{error.message}</p>
        <p className="mt-1 text-xs text-rose-900/70">API base URL: <code>{API_BASE_URL}</code></p>
      </div>
      <button type="button" onClick={onRetry} className="h-9 shrink-0 rounded-lg border border-rose-200 bg-white px-3 text-xs font-semibold text-rose-800 hover:bg-rose-100">
        Retry
      </button>
    </div>
  )
}

function ReturnForm({
  operators,
  isPending,
  error,
  onCancel,
  onSubmit
}: {
  operators: Employee[]
  isPending: boolean
  error: Error | null
  onCancel: () => void
  onSubmit: (input: ReturnLoanInput) => void
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [operatorId, setOperatorId] = useState('')
  const [status, setStatus] = useState<ReturnLoanInput['status']>('available')
  const [unavailableNote, setUnavailableNote] = useState('')

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({
      operatorId,
      status,
      unavailableNote: status === 'unavailable' ? unavailableNote.trim() || null : null
    })
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
      <div>
        <h3 ref={headingRef} tabIndex={-1} className="text-sm font-semibold text-slate-900 outline-none">Process return</h3>
        <p className="mt-1 text-xs text-slate-500">Record who received the device and whether it is ready for another loan.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Return processed by</span>
          <select
            required
            value={operatorId}
            onChange={(event) => setOperatorId(event.currentTarget.value)}
            disabled={isPending || operators.length === 0}
            className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          >
            <option value="" disabled>Select an IT/Admin operator</option>
            {operators.map((operator) => <option key={operator.id} value={operator.id}>{operator.displayName}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Returned device status</span>
          <select
            value={status}
            onChange={(event) => setStatus(event.currentTarget.value as ReturnLoanInput['status'])}
            disabled={isPending}
            className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          >
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </label>
      </div>

      {status === 'unavailable' && (
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Unavailable note <span className="font-normal text-slate-400">(optional)</span></span>
          <textarea
            value={unavailableNote}
            onChange={(event) => setUnavailableNote(event.currentTarget.value)}
            disabled={isPending}
            rows={2}
            placeholder="Add a short reason or service note"
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-500 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
        </label>
      )}

      {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">{error.message}</p>}

      <div className="flex justify-end gap-2 border-t border-indigo-100 pt-3">
        <button type="button" onClick={onCancel} disabled={isPending} className="h-10 rounded-xl px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50">Cancel</button>
        <button type="submit" disabled={isPending || operators.length === 0} className="h-10 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">
          {isPending ? 'Saving return…' : 'Complete return'}
        </button>
      </div>
    </form>
  )
}

function LoanRow({
  loan,
  device,
  borrower,
  issuedBy,
  operators,
  isReturning,
  isAnyReturnPending,
  returnIsPending,
  returnError,
  onBeginReturn,
  onCancelReturn,
  onReturn
}: {
  loan: ActiveLoan
  device: Device | undefined
  borrower: Employee | undefined
  issuedBy: Employee | undefined
  operators: Employee[]
  isReturning: boolean
  isAnyReturnPending: boolean
  returnIsPending: boolean
  returnError: Error | null
  onBeginReturn: () => void
  onCancelReturn: () => void
  onReturn: (input: ReturnLoanInput) => void
}) {
  const returnButtonRef = useRef<HTMLButtonElement | null>(null)
  const wasReturningRef = useRef(false)

  useEffect(() => {
    if (isReturning) {
      wasReturningRef.current = true
      return
    }
    if (wasReturningRef.current) {
      returnButtonRef.current?.focus()
      wasReturningRef.current = false
    }
  }, [isReturning])

  return (
    <article className="p-5 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold text-indigo-700">{device?.assetTag ?? 'Device unavailable'}</p>
          <h3 className="mt-1 truncate text-base font-semibold text-slate-900">{device?.brandModel ?? 'Device details unavailable'}</h3>
          <p className="mt-1 text-sm text-slate-500">{device?.category ?? 'Inventory record could not be loaded'}</p>
        </div>
        {!isReturning && (
          <button ref={returnButtonRef} type="button" aria-label={`Return device ${device?.assetTag ?? ''}`} onClick={onBeginReturn} disabled={isAnyReturnPending} className="h-10 shrink-0 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">
            Return device
          </button>
        )}
      </div>

      <dl className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs font-medium text-slate-500">Borrower</dt>
          <dd className="mt-1 font-semibold text-slate-800">{borrower?.displayName ?? 'Employee unavailable'}</dd>
          {borrower && <dd className="mt-0.5 text-xs text-slate-500">{borrower.department} · {borrower.role}</dd>}
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-500">Issued by</dt>
          <dd className="mt-1 font-semibold text-slate-800">{issuedBy?.displayName ?? 'Employee unavailable'}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-500">Checked out</dt>
          <dd className="mt-1 font-semibold text-slate-800">{formatDate(loan.checkedOutAt)}</dd>
        </div>
      </dl>

      {isReturning && (
        <ReturnForm
          operators={operators}
          isPending={returnIsPending}
          error={returnError}
          onCancel={onCancelReturn}
          onSubmit={onReturn}
        />
      )}
    </article>
  )
}

export function Page() {
  const [deviceId, setDeviceId] = useState('')
  const [borrowerId, setBorrowerId] = useState('')
  const [operatorId, setOperatorId] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [returningLoanId, setReturningLoanId] = useState<string | null>(null)
  const noticeRef = useRef<HTMLParagraphElement>(null)
  const queryClient = useQueryClient()

  const devicesQuery = useQuery({ queryKey: devicesKey, queryFn: listDevices })
  const employeesQuery = useQuery({ queryKey: employeesKey, queryFn: listEmployees })
  const activeLoansQuery = useQuery({ queryKey: activeLoansKey, queryFn: listActiveLoans })
  const devices = devicesQuery.data ?? []
  const employees = employeesQuery.data ?? []
  const activeLoans = activeLoansQuery.data ?? []
  const availableDevices = useMemo(() => devices.filter((device) => device.status === 'available'), [devices])
  const operators = useMemo(() => employees.filter(isLoanOperator), [employees])
  const devicesById = useMemo(() => new Map(devices.map((device) => [device.id, device])), [devices])
  const employeesById = useMemo(() => new Map(employees.map((employee) => [employee.id, employee])), [employees])

  useEffect(() => {
    if (notice) noticeRef.current?.focus()
  }, [notice])

  const issueMutation = useMutation<void, Error, CreateLoanInput>({
    mutationFn: createLoan,
    onSuccess: (_result, input) => {
      const borrower = employeesById.get(input.borrowerId)
      const device = devicesById.get(input.deviceId)
      setNotice(`Loan recorded for ${borrower?.displayName ?? 'the selected employee'} · ${device?.assetTag ?? 'device'}.`)
      setDeviceId('')
      setBorrowerId('')
      setOperatorId('')
      setFormError(null)
      void queryClient.invalidateQueries({ queryKey: activeLoansKey })
      void queryClient.invalidateQueries({ queryKey: devicesKey })
    }
  })

  const returnMutation = useMutation<void, Error, { loan: ActiveLoan; input: ReturnLoanInput }>({
    mutationFn: ({ loan, input }) => returnLoan(loan.id, input),
    onSuccess: (_result, { loan }) => {
      const device = devicesById.get(loan.deviceId)
      setReturningLoanId(null)
      setNotice(`Return recorded for ${device?.assetTag ?? 'the device'}.`)
      void queryClient.invalidateQueries({ queryKey: activeLoansKey })
      void queryClient.invalidateQueries({ queryKey: devicesKey })
    }
  })

  function handleIssue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)
    setNotice(null)
    issueMutation.reset()

    const selectedDevice = availableDevices.find((device) => device.id === deviceId)
    const selectedBorrower = employees.find((employee) => employee.id === borrowerId)
    const selectedOperator = operators.find((employee) => employee.id === operatorId)

    if (!selectedDevice || !selectedBorrower || !selectedOperator) {
      setFormError('Choose an available device, a borrower, and an IT/Admin operator.')
      return
    }

    issueMutation.mutate({ deviceId, borrowerId, operatorId })
  }

  function beginReturn(loanId: string) {
    issueMutation.reset()
    returnMutation.reset()
    setReturningLoanId(loanId)
    setNotice(null)
  }

  const issueDataReady = Boolean(devicesQuery.data && employeesQuery.data)
  const canIssue = issueDataReady && availableDevices.length > 0 && employees.length > 0 && operators.length > 0

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">Loans / Active</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-[34px]">Loan and return</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Issue an available device to any seeded employee, then record its return with an IT/Admin operator.</p>
      </div>

      {notice && <p ref={noticeRef} tabIndex={-1} role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 outline-none">{notice}</p>}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <section aria-labelledby="issue-loan-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/[0.02] sm:p-6">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-600">Checkout</p>
            <h2 id="issue-loan-title" className="mt-1 text-lg font-semibold text-slate-900">Issue a device</h2>
            <p className="mt-1 text-sm text-slate-500">Only available devices can be checked out.</p>
          </div>

          <div className="space-y-3">
            {devicesQuery.isError && <QueryError title="Could not load available devices" error={devicesQuery.error} onRetry={() => { void devicesQuery.refetch() }} />}
            {employeesQuery.isError && <QueryError title="Could not load employees and operators" error={employeesQuery.error} onRetry={() => { void employeesQuery.refetch() }} />}
          </div>

          {(devicesQuery.isPending || employeesQuery.isPending) && (
            <p role="status" className="my-4 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">Loading devices and employee options…</p>
          )}

          {employeesQuery.data && operators.length === 0 && (
            <p role="alert" className="my-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">No seeded IT/Admin employees are available as loan operators.</p>
          )}

          {devicesQuery.data && availableDevices.length === 0 && (
            <p role="status" className="my-4 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">There are no available devices to loan right now.</p>
          )}

          {employeesQuery.data && employees.length === 0 && (
            <p role="status" className="my-4 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">No seeded employees were returned by the API.</p>
          )}

          <form onSubmit={handleIssue} className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Available device</span>
              <select
                required
                value={deviceId}
                onChange={(event) => {
                  setDeviceId(event.currentTarget.value)
                  setNotice(null)
                  setFormError(null)
                  issueMutation.reset()
                }}
                disabled={issueMutation.isPending || !issueDataReady || availableDevices.length === 0}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:bg-slate-50 disabled:text-slate-400"
              >
                <option value="" disabled>Select a device</option>
                {availableDevices.map((device) => <option key={device.id} value={device.id}>{device.assetTag} · {device.category} · {device.brandModel}</option>)}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Borrower</span>
              <select
                required
                value={borrowerId}
                onChange={(event) => {
                  setBorrowerId(event.currentTarget.value)
                  setNotice(null)
                  setFormError(null)
                  issueMutation.reset()
                }}
                disabled={issueMutation.isPending || !employeesQuery.data?.length}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:bg-slate-50 disabled:text-slate-400"
              >
                <option value="" disabled>Select any seeded employee</option>
                {employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.displayName} · {employee.department}</option>)}
              </select>
              <span className="mt-1.5 block text-xs text-slate-500">All seeded employees may borrow devices.</span>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Issued by</span>
              <select
                required
                value={operatorId}
                onChange={(event) => {
                  setOperatorId(event.currentTarget.value)
                  setNotice(null)
                  setFormError(null)
                  issueMutation.reset()
                }}
                disabled={issueMutation.isPending || operators.length === 0}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:bg-slate-50 disabled:text-slate-400"
              >
                <option value="" disabled>Select an IT/Admin operator</option>
                {operators.map((operator) => <option key={operator.id} value={operator.id}>{operator.displayName}</option>)}
              </select>
            </label>

            {formError && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">{formError}</p>}
            {issueMutation.error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">{issueMutation.error.message}</p>}

            <button type="submit" disabled={!canIssue || issueMutation.isPending} className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">
              {issueMutation.isPending ? 'Recording loan…' : 'Issue device'}
            </button>
          </form>
        </section>

        <section aria-labelledby="active-loans-title" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-950/[0.02]">
          <div className="flex items-end justify-between gap-4 border-b border-slate-200 p-5 sm:px-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-600">Currently assigned</p>
              <h2 id="active-loans-title" className="mt-1 text-lg font-semibold text-slate-900">Active loans</h2>
            </div>
            {activeLoansQuery.data && <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{activeLoans.length}</span>}
          </div>

          {activeLoansQuery.isError && (
            <div className="p-5 sm:p-6">
              <QueryError title="Could not load active loans" error={activeLoansQuery.error} onRetry={() => { void activeLoansQuery.refetch() }} />
            </div>
          )}

          {activeLoansQuery.isPending && <p role="status" className="p-8 text-center text-sm text-slate-500">Loading active loans…</p>}

          {activeLoansQuery.data && activeLoans.length === 0 && (
            <div className="p-10 text-center">
              <p className="text-sm font-semibold text-slate-700">No active loans</p>
              <p className="mt-1 text-xs text-slate-500">New checkouts will appear here after they are recorded.</p>
            </div>
          )}

          {activeLoans.length > 0 && (
            <div className="divide-y divide-slate-100">
              {activeLoans.map((loan) => (
                <LoanRow
                  key={loan.id}
                  loan={loan}
                  device={devicesById.get(loan.deviceId)}
                  borrower={employeesById.get(loan.borrowerId)}
                  issuedBy={employeesById.get(loan.operatorId)}
                  operators={operators}
                  isReturning={returningLoanId === loan.id}
                  isAnyReturnPending={returnMutation.isPending}
                  returnIsPending={returnMutation.isPending && returnMutation.variables?.loan.id === loan.id}
                  returnError={returnMutation.variables?.loan.id === loan.id ? returnMutation.error : null}
                  onBeginReturn={() => beginReturn(loan.id)}
                  onCancelReturn={() => {
                    setReturningLoanId(null)
                    returnMutation.reset()
                  }}
                  onReturn={(input) => returnMutation.mutate({ loan, input })}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
