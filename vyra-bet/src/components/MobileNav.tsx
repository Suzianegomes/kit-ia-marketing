import { NavLink } from 'react-router-dom'
import { House, Gem, Trophy, Gift, Wallet } from 'lucide-react'
import { useSideAction } from '../hooks/useSideAction'

const items = [
  { label: 'Início', icon: House, to: '/' },
  { label: 'Cassino', icon: Gem, to: '/cassino' },
  { label: 'Esportes', icon: Trophy, to: '/esportes' },
  { label: 'Promoções', icon: Gift, to: '/promocoes' },
]

/** Barra de navegação inferior (celular). */
export default function MobileNav() {
  const runAction = useSideAction()
  const base = 'flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition'

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t border-border bg-bg/95 backdrop-blur-md md:hidden" aria-label="Navegação inferior">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) => `${base} ${isActive ? 'text-magenta' : 'text-faint hover:text-text'}`}
        >
          <item.icon className="h-5 w-5" />
          {item.label}
        </NavLink>
      ))}
      <button onClick={() => runAction('wallet')} className={`${base} text-faint hover:text-text`}>
        <Wallet className="h-5 w-5" />
        Carteira
      </button>
    </nav>
  )
}
