import { Link, useLocation } from 'react-router-dom'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { sidebarItems, type SideItem } from '../data/navigation'
import { useSideAction } from '../hooks/useSideAction'

interface Props {
  expanded: boolean
  onToggle: () => void
}

/** Barra lateral só com ícones (desktop). Pode ser expandida para mostrar os nomes. */
export default function Sidebar({ expanded, onToggle }: Props) {
  const location = useLocation()
  const runAction = useSideAction()

  const isActive = (item: SideItem) => {
    if (!item.to) return false
    const url = new URL(item.to, 'http://x')
    if (url.pathname !== location.pathname) return false
    const cat = new URLSearchParams(location.search).get('cat')
    return (url.searchParams.get('cat') ?? null) === cat && !url.hash
  }

  return (
    <aside
      className={`fixed bottom-0 left-0 top-16 z-30 hidden flex-col border-r border-border bg-bg py-4 transition-[width] duration-300 md:flex ${
        expanded ? 'w-56' : 'w-[72px]'
      }`}
      aria-label="Navegação lateral"
    >
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto overflow-x-hidden px-3 scrollbar-none">
        {sidebarItems.map((item) => {
          const active = isActive(item)
          const cls = `group relative flex h-12 items-center gap-3 rounded-xl px-3 transition ${
            active ? 'bg-magenta/15 text-white ring-1 ring-magenta/50' : 'text-muted hover:bg-panel hover:text-text'
          }`
          const content = (
            <>
              <item.icon className={`h-5 w-5 shrink-0 ${active ? 'text-magenta' : ''}`} />
              <span className={`whitespace-nowrap text-sm font-semibold transition-opacity duration-200 ${expanded ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
                {item.label}
              </span>
              {!expanded && (
                <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg border border-border bg-panel px-2.5 py-1 text-xs font-semibold text-text opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100">
                  {item.label}
                </span>
              )}
            </>
          )
          return item.to ? (
            <Link key={item.label} to={item.to} className={cls} aria-label={item.label} aria-current={active ? 'page' : undefined}>
              {content}
            </Link>
          ) : (
            <button key={item.label} onClick={() => runAction(item.action)} className={cls} aria-label={item.label}>
              {content}
            </button>
          )
        })}
      </nav>
      <div className="px-3 pt-2">
        <button
          onClick={onToggle}
          className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-faint transition hover:bg-panel hover:text-text"
          aria-label={expanded ? 'Recolher menu lateral' : 'Expandir menu lateral'}
        >
          {expanded ? <PanelLeftClose className="h-5 w-5 shrink-0" /> : <PanelLeftOpen className="h-5 w-5 shrink-0" />}
          {expanded && <span className="whitespace-nowrap text-sm">Recolher</span>}
        </button>
      </div>
    </aside>
  )
}
