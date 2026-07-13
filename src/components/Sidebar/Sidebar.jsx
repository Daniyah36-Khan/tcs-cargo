import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: 'M4 13h6V4H4v9Zm0 7h6v-5H4v5Zm10 0h6V11h-6v9Zm0-16v5h6V4h-6Z' },
  { to: '/orders', label: 'Orders', icon: 'M3 7l9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M3 7l9 4m0 0l9-4m-9 4v10' },
  { to: '/tracking', label: 'Tracking', icon: 'M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11Zm0-9a2 2 0 100-4 2 2 0 000 4Z' },
  { to: '/customers', label: 'Customers', icon: 'M17 21v-2a4 4 0 00-3-3.87M9 21v-2a4 4 0 013-3.87m0-4a4 4 0 100-8 4 4 0 000 8Zm8 4v-2a4 4 0 00-3-3.87m0-4a4 4 0 100-6' },
  { to: '/profile', label: 'Profile', icon: 'M20 21a8 8 0 10-16 0M12 11a4 4 0 100-8 4 4 0 000 8Z' },
]

/**
 * Collapsible, responsive sidebar with active-link highlighting.
 * On mobile it renders as an off-canvas panel controlled by `isOpen`.
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 */
export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-30 bg-navy-950/50 lg:hidden" onClick={onClose} aria-hidden="true" />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 transform bg-navy-900 transition-transform duration-200 lg:static lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-16 items-center gap-2 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h9v6H3zM12 11h4l3 3v0h-7z" />
              <circle cx="7" cy="17" r="1.4" fill="white" />
              <circle cx="16" cy="17" r="1.4" fill="white" />
            </svg>
          </div>
          <span className="font-display text-lg font-bold text-white">TCS Cargo</span>
        </div>

        <nav className="mt-4 space-y-1 px-3">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                ${isActive ? 'bg-amber-500 text-white' : 'text-navy-200 hover:bg-navy-800 hover:text-white'}`
              }
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
              </svg>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-navy-800 px-6 py-4">
          <p className="text-xs text-navy-400">TCS Cargo Services © 2026</p>
        </div>
      </aside>
    </>
  )
}
