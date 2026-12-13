import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import MobileNav from './MobileNav'
import Footer from './Footer'
import BetSlip from './BetSlip'
import AuthModal from './AuthModal'
import AgeGate from './AgeGate'
import Toaster from './Toaster'

const SPORTS_ROUTES = ['/esportes', '/ao-vivo']

export default function Layout() {
  const [expanded, setExpanded] = useState(false)
  const { pathname, hash, search } = useLocation()
  const onSportsPage = SPORTS_ROUTES.includes(pathname)

  // Volta ao topo ao trocar de página (ou rola até a âncora, ex.: #torneios)
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash, search])

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar expanded={expanded} onToggle={() => setExpanded((v) => !v)} />

      <div className={`pt-16 transition-[padding] duration-300 ${expanded ? 'md:pl-56' : 'md:pl-[72px]'}`}>
        <main key={pathname} className="mx-auto max-w-7xl animate-fade-in px-4 pb-8 pt-6 sm:px-6">
          <Outlet />
        </main>
        <div className="pb-16 md:pb-0">
          <Footer />
        </div>
      </div>

      <MobileNav />
      {/* Na página de Esportes o cupom fica fixo na coluna da direita (telas grandes). */}
      <div className={onSportsPage ? 'lg:hidden' : ''}>
        <BetSlip variant="drawer" />
      </div>
      <AuthModal />
      <AgeGate />
      <Toaster />
    </div>
  )
}
