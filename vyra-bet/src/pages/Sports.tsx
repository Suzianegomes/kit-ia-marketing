import { useMemo, useState } from 'react'
import { Trophy, Radio } from 'lucide-react'
import MatchCard from '../components/MatchCard'
import BetSlip from '../components/BetSlip'
import { matches } from '../data/matches'
import type { Match } from '../types'

type Tab = 'todos' | 'ao-vivo' | 'proximos'
const sports: (Match['sport'] | 'Todos')[] = ['Todos', 'Futebol', 'Basquete', 'Tênis', 'Vôlei']

/** Página de Esportes (também usada em /ao-vivo, já com o filtro "Ao vivo"). */
export default function Sports({ liveOnly = false }: { liveOnly?: boolean }) {
  const [tab, setTab] = useState<Tab>(liveOnly ? 'ao-vivo' : 'todos')
  const [sport, setSport] = useState<(typeof sports)[number]>('Todos')

  const list = useMemo(
    () =>
      matches.filter(
        (m) => (tab === 'todos' || (tab === 'ao-vivo' ? m.live : !m.live)) && (sport === 'Todos' || m.sport === sport),
      ),
    [tab, sport],
  )
  const liveCount = matches.filter((m) => m.live).length

  const tabs: { id: Tab; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'ao-vivo', label: `Ao vivo (${liveCount})` },
    { id: 'proximos', label: 'Próximos' },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="min-w-0 space-y-5">
        <div>
          <h1 className="flex items-center gap-2 font-display text-3xl font-bold">
            {liveOnly ? <Radio className="h-7 w-7 text-green" /> : <Trophy className="h-7 w-7 text-gold" />}
            {liveOnly ? 'Ao Vivo' : 'Esportes'}
          </h1>
          <p className="mt-1 text-muted">Clique em uma odd para montar o seu cupom. Odds fictícias.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-xl border border-border bg-panel p-1" role="tablist">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === t.id ? 'bg-magenta text-white' : 'text-muted hover:text-text'}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            {sports.map((s) => (
              <button
                key={s}
                onClick={() => setSport(s)}
                className={`shrink-0 rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                  sport === s ? 'border-gold bg-gold/10 text-gold' : 'border-border text-muted hover:text-text'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="hidden grid-cols-[1fr_minmax(0,300px)] gap-6 px-4 text-xs font-semibold uppercase tracking-wide text-faint md:grid">
          <span>Partida</span>
          <span className="grid grid-cols-3 text-center">
            <span>1</span>
            <span>X</span>
            <span>2</span>
          </span>
        </div>

        <div className="space-y-3">
          {list.length ? (
            list.map((m) => <MatchCard key={m.id} match={m} variant="row" />)
          ) : (
            <p className="panel p-8 text-center text-muted">Nenhuma partida encontrada com esses filtros.</p>
          )}
        </div>
      </div>

      <div className="hidden lg:block">
        <BetSlip variant="inline" />
      </div>
    </div>
  )
}
