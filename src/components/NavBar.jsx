
import { NavLink } from 'react-router-dom'
import blackLogo from '../../public/favicon.svg'
import whiteLogo from '../../public/favicon.svg'

const links = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'About', path: '/about', icon: 'about' },
  { label: 'Projects', path: '/projects', icon: 'projects' },
  { label: 'Contact', path: '/contact', icon: 'contact' },
]

function NavIcon({ name }) {
  const icons = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    about: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </>
    ),
    projects: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 4v5" />
      </>
    ),
    contact: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {icons[name]}
    </svg>
  )
}

function NavLinks({ mobile = false }) {
  return (
    <nav
      aria-label={mobile ? 'Mobile navigation' : 'Main navigation'}
      className={
        mobile
          ? 'grid grid-cols-4 gap-1'
          : 'flex items-center gap-7'
      }
    >
      {links.map(({ label, path, icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === '/'}
          className={({ isActive }) =>
            mobile
              ? `group relative flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#b7ff3c] text-black shadow-[0_0_18px_rgba(183,255,60,0.15)]'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-950 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white'
                }`
              : `group relative isolate flex items-center justify-center rounded-full px-2 py-3 text-[13px] transition-colors duration-300 ${
                  isActive
                    ? 'font-semibold text-gray-950 dark:text-white'
                    : 'font-medium text-gray-500 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
                }`
          }
        >
          {({ isActive }) => (
            <>
              {mobile && <NavIcon name={icon} />}

              <span>{label}</span>

              {!mobile && (
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 text-sm leading-none transition-all duration-200 ${
                    isActive
                      ? 'translate-y-0 opacity-100 text-[#a4e92d]'
                      : 'translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
                  }`}
                >
                  ✦
                </span>
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

function NavBar({ isDark }) {
  const logo = isDark ? whiteLogo : blackLogo

  return (
    <>
      {/* TOP NAVIGATION */}
      <header className="sticky top-3 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-7xl pt-3 sm:top-4 sm:w-[calc(100%-2rem)] sm:pt-4">
        <div className="grid min-h-[60px] grid-cols-[1fr_auto_1fr] items-center rounded-2xl border border-gray-200/80 bg-white/90 px-3 shadow-[0_8px_40px_rgba(0,0,0,0.06)] backdrop-blur-2xl transition-colors duration-300 dark:border-white/10 dark:bg-[#191919]/90 dark:shadow-black/20 sm:min-h-[76px] sm:px-7">

          {/* LOGO */}
          <NavLink
            to="/"
            aria-label="Ankit Batviya, home"
            className="w-fit transition-opacity hover:opacity-70"
          >
            <img
              src={logo}
              alt="Ankit Batviya"
              className="h-10 w-auto max-w-[130px] object-contain object-center sm:h-14 sm:max-w-[180px]"
            />
          </NavLink>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:block">
            <NavLinks />
          </div>

          {/* LET'S TALK BUTTON */}
          <div className="flex items-center justify-self-end">
            <NavLink
              to="/contact"
              className="group inline-flex min-h-8 items-center gap-1 rounded-full bg-[#b7ff3c] px-2.5 text-[10px] font-bold text-black shadow-[0_4px_15px_rgba(183,255,60,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(183,255,60,0.3)] sm:min-h-11 sm:gap-3 sm:px-5 sm:text-sm"
            >
              Let's talk

              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:text-lg">
                ↗
              </span>
            </NavLink>
          </div>
        </div>
      </header>

      {/* MOBILE BOTTOM NAVIGATION */}
      <div className="fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-[100] px-3 lg:hidden">
        <div className="mx-auto max-w-[430px] rounded-2xl border border-gray-200/80 bg-white/95 p-2 shadow-[0_12px_45px_rgba(0,0,0,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#191919]/95 dark:shadow-black/40">
          <NavLinks mobile />
        </div>
      </div>
    </>
  )
}

export default NavBar
