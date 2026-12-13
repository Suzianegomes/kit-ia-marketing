import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X, LogOut, Wallet, ShieldCheck } from 'lucide-react'
import Logo from './Logo'
import SearchBox from './SearchBox'
import { mainMenu } from '../data/navigation'
import { useApp } from '../context/AppContext'
import { formatBRL } from '../utils/format'

export default function Header() {
  const { user, openAuth, logout } = useApp()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const location = useLocation()

  // Fecha o menu do celular ao trocar de página
  useEffect(() => {
    setDrawerOpen(false)
    setUserMenu(false)
  }, [location.pathname, location.search])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-border bg-bg/90 backdrop-blur-md">
        <div className="flex h-full items-center gap-2 px-2 sm:gap-3 sm:px-4 lg:gap-6 lg:px-6">
          <button
            onClick={() => setDrawerOpen(true)}
            className="-ml-1 rounded-lg p-2 text-muted transition hover:bg-panel hover:text-text lg:hidden"
            aria-label="Abrir menu"
          >
            <Menu className="h-6 w-6" />
          </button>

          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Menu principal">
            {mainMenu.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative rounded-lg px-3 py-2 text-sm font-semibold transition hover:text-white ${
                    isActive ? 'text-white after:absolute after:inset-x-3 after:-bottom-[13px] after:h-0.5 after:rounded-full after:bg-magenta' : 'text-muted'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <SearchBox className="ml-auto hidden w-full max-w-xs md:block" />

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            {user ? (
              <div className="relative flex items-center gap-2">
                <span className="hidden items-center gap-1.5 rounded-xl border border-gold/40 bg-gold/10 px-3 py-2 text-sm font-bold text-gold sm:inline-flex">
                  <Wallet className="h-4 w-4" />
                  {formatBRL(user.balance)}
                </span>
                <button
                  onClick={() => setUserMenu((v) => !v)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-magenta font-display font-bold text-white transition hover:shadow-glow-magenta"
                  aria-label="Menu da conta"
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>
                {userMenu && (
                  <div className="panel absolute right-0 top-12 w-56 animate-slide-up p-2 shadow-2xl">
                    <p className="px-3 pt-1 text-sm font-semibold">{user.name}</p>
                    <p className="truncate px-3 pb-2 text-xs text-faint">{user.email}</p>
                    <p className="mx-3 mb-2 rounded-lg bg-bg px-3 py-2 text-sm font-bold text-gold sm:hidden">{formatBRL(user.balance)}</p>
                    <button
                      onClick={logout}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-border hover:text-text"
                    >
                      <LogOut className="h-4 w-4" /> Sair
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button onClick={() => openAuth('login')} className="btn-gold whitespace-nowrap px-2.5 text-[11px] sm:px-4 sm:text-sm">
                  Entrar
                </button>
                <button onClick={() => openAuth('register')} className="btn-magenta whitespace-nowrap px-2.5 text-[11px] sm:px-4 sm:text-sm">
                  Cadastre-se
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Menu lateral do celular (hambúrguer) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 animate-fade-in bg-black/70" onClick={() => setDrawerOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[82%] max-w-xs animate-slide-in-left flex-col gap-6 border-r border-border bg-bg p-5">
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setDrawerOpen(false)} className="rounded-lg p-2 text-muted hover:bg-panel hover:text-text" aria-label="Fechar menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <SearchBox onDone={() => setDrawerOpen(false)} />
            <nav className="flex flex-col gap-1" aria-label="Menu principal">
              {mainMenu.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 font-semibold transition ${isActive ? 'bg-panel text-white ring-1 ring-magenta/50' : 'text-muted hover:bg-panel hover:text-text'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <NavLink to="/jogo-responsavel" className="mt-auto flex items-center gap-2 text-sm text-muted hover:text-text">
              <ShieldCheck className="h-4 w-4 text-green" /> Jogo Responsável
            </NavLink>
          </aside>
        </div>
      )}
    </>
  )
}
