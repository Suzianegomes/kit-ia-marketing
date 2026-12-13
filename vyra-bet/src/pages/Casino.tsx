import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Gem, X } from 'lucide-react'
import CategoryChips from '../components/CategoryChips'
import GameCard from '../components/GameCard'
import { games } from '../data/games'
import { categories } from '../data/categories'
import type { CategoryId } from '../types'

const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
type Sort = 'populares' | 'az' | 'novos'

export default function Casino() {
  const [params, setParams] = useSearchParams()
  const cat = (params.get('cat') as CategoryId | null) ?? null
  const q = params.get('q') ?? ''
  const sort = (params.get('ordem') as Sort | null) ?? 'populares'

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const list = useMemo(() => {
    const nq = normalize(q)
    const filtered = games.filter((g) => (!cat || g.categories.includes(cat)) && (!nq || normalize(g.name).includes(nq)))
    const score = (g: (typeof games)[number]) => (g.popular ? 3 : 0) + (g.hot ? 2 : 0) + (g.isNew ? 1 : 0)
    if (sort === 'az') return [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
    if (sort === 'novos') return [...filtered].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew))
    return [...filtered].sort((a, b) => score(b) - score(a))
  }, [cat, q, sort])

  const catLabel = categories.find((c) => c.id === cat)?.label

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="flex items-center gap-2 font-display text-3xl font-bold">
            <Gem className="h-7 w-7 text-magenta" /> Cassino
          </h1>
          <p className="mt-1 text-muted">
            {list.length} {list.length === 1 ? 'jogo' : 'jogos'}
            {catLabel ? ` em ${catLabel}` : ''}
            {q ? ` para “${q}”` : ''}
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
            <input value={q} onChange={(e) => update('q', e.target.value)} placeholder="Buscar jogos..." className="input h-11 py-0 pl-9 pr-9" aria-label="Buscar jogos" />
            {q && (
              <button onClick={() => update('q', null)} className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-text" aria-label="Limpar busca">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <select value={sort} onChange={(e) => update('ordem', e.target.value === 'populares' ? null : e.target.value)} className="input h-11 w-auto py-0" aria-label="Ordenar">
            <option value="populares">Populares</option>
            <option value="novos">Novidades</option>
            <option value="az">A–Z</option>
          </select>
        </div>
      </div>

      <CategoryChips selected={cat} onChange={(id) => update('cat', id)} showAll />

      {list.length ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {list.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      ) : (
        <div className="panel flex flex-col items-center gap-3 p-12 text-center">
          <Search className="h-10 w-10 text-faint" />
          <p className="text-muted">Nenhum jogo encontrado com esses filtros.</p>
          <button onClick={() => setParams({})} className="btn-ghost">
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  )
}
