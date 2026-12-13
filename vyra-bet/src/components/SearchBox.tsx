import { useMemo, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { games } from '../data/games'

/** Campo "Buscar jogos..." com sugestões. Enter leva para o Cassino filtrado. */
export default function SearchBox({ className = '', onDone }: { className?: string; onDone?: () => void }) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  const results = useMemo(() => {
    const q = normalize(query)
    if (!q) return []
    return games.filter((g) => normalize(g.name).includes(q)).slice(0, 5)
  }, [query])

  const go = (q: string) => {
    navigate(q ? `/cassino?q=${encodeURIComponent(q)}` : '/cassino')
    setQuery('')
    inputRef.current?.blur()
    onDone?.()
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    go(query.trim())
  }

  return (
    <form onSubmit={onSubmit} role="search" className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => window.setTimeout(() => setFocused(false), 150)}
        placeholder="Buscar jogos..."
        aria-label="Buscar jogos"
        className="h-10 w-full rounded-xl border border-border bg-panel pl-9 pr-3 text-sm text-text placeholder:text-faint transition focus:border-magenta focus:outline-none focus:ring-2 focus:ring-magenta/30"
      />
      {focused && query && (
        <div className="panel absolute left-0 right-0 top-12 z-50 animate-slide-up overflow-hidden p-1 shadow-2xl">
          {results.length === 0 ? (
            <p className="px-3 py-2 text-sm text-muted">Nenhum jogo encontrado.</p>
          ) : (
            results.map((g) => (
              <button
                key={g.id}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => go(g.name)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-border"
              >
                <span className="h-8 w-6 shrink-0 rounded" style={{ background: `linear-gradient(160deg, ${g.colors[0]}, ${g.colors[1]})` }} />
                <span className="font-medium">{g.name}</span>
                <span className="ml-auto text-xs text-faint">{g.provider}</span>
              </button>
            ))
          )}
        </div>
      )}
    </form>
  )
}

function normalize(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}
