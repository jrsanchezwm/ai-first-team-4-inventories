import type { ReactNode } from 'react'
import { usePageContext } from 'vike-react/usePageContext'
import './styles.css'

function InventoryMark() {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
        <path d="M4.75 6.25h14.5v11.5H4.75z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M8 9.5h8M8 12h8M8 14.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </span>
  )
}

function InventoryIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <path d="M4.75 6.25h14.5v11.5H4.75z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 9.5h8M8 12h8M8 14.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function LoanIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <path d="M6.5 5.75h8l3 3v9.5H6.5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M14.5 5.75v3h3M9 12h6M9 15h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PrimaryNavigation({ mobile = false }: { mobile?: boolean }) {
  const { urlPathname } = usePageContext()
  const isLoansPage = urlPathname.startsWith('/loans')

  if (mobile) {
    return (
      <nav aria-label="Primary navigation" className="flex items-center gap-2 overflow-x-auto px-4 py-2.5 lg:hidden">
        <a
          href="/"
          aria-current={!isLoansPage ? 'page' : undefined}
          className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${!isLoansPage ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}
        >
          <InventoryIcon />
          Inventory
        </a>
        <a
          href="/loans"
          aria-current={isLoansPage ? 'page' : undefined}
          className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${isLoansPage ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}
        >
          <LoanIcon />
          Loans
        </a>
      </nav>
    )
  }

  return (
    <nav aria-label="Primary navigation" className="mt-9">
      <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</p>
      <a
        href="/"
        aria-current={!isLoansPage ? 'page' : undefined}
        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${!isLoansPage ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}
      >
        <InventoryIcon />
        Inventory
      </a>
      <a
        href="/loans"
        aria-current={isLoansPage ? 'page' : undefined}
        className={`mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${isLoansPage ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}
      >
        <LoanIcon />
        Loans
      </a>
    </nav>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:ring-2 focus:ring-indigo-600"
      >
        Skip to main content
      </a>
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-200 bg-white px-5 py-6 lg:flex">
        <a href="/" className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
          <InventoryMark />
          <span>
            <span className="block text-sm font-bold tracking-tight text-slate-900">Device Inventory</span>
            <span className="mt-0.5 block text-xs text-slate-500">Local workspace</span>
          </span>
        </a>

        <PrimaryNavigation />

        <div className="mt-auto rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Local development
          </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">Inventory changes are sent to the local device API.</p>
        </div>
      </aside>

      <div className="min-w-0 lg:pl-64">
        <header className="flex h-[68px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="lg:hidden"><InventoryMark /></span>
            <div>
              <p className="hidden text-xs font-medium text-slate-500 sm:block">DEVICE INVENTORY <span className="px-1 text-slate-300">/</span> LOCAL WORKSPACE</p>
              <p className="text-sm font-semibold text-slate-800 sm:hidden">Device Inventory</p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
            <span className="size-1.5 rounded-full bg-amber-500" aria-hidden="true" />
            Local workspace
          </div>
        </header>

        <PrimaryNavigation mobile />

        <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1440px] px-4 py-7 outline-none sm:px-8 sm:py-9">
          {children}
        </main>

        <footer className="border-t border-slate-200 px-4 py-5 text-center text-xs text-slate-500 sm:px-8">
          Device Inventory <span className="px-1 text-slate-300">·</span> Local development
        </footer>
      </div>
    </div>
  )
}
