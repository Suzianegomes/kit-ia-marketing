import { useEffect, useState } from 'react'
import { initialWinners, randomWinner } from '../data/winners'
import type { Winner } from '../types'
import { formatBRL, maskName } from '../utils/format'

const VISIBLE = 5
const INTERVAL = 4000

/** Lista de ganhadores em tempo real: a cada 4 s entra um novo no topo e o último sai. */
export default function WinnersFeed() {
  // Guardamos 1 item extra (escondido) para o último sair suavemente.
  const [winners, setWinners] = useState<Winner[]>(initialWinners)
  const [fresh, setFresh] = useState<string | null>(null)

  useEffect(() => {
    const id = window.setInterval(() => {
      const w = randomWinner()
      setFresh(w.id)
      setWinners((prev) => [w, ...prev].slice(0, VISIBLE + 1))
    }, INTERVAL)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="panel overflow-hidden">
      <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-border px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-faint sm:grid-cols-[1fr_1fr_160px]">
        <span>Jogador</span>
        <span className="hidden sm:block">Jogo</span>
        <span className="text-right">Ganho</span>
      </div>
      {/* Altura fixa de 5 linhas (5 × 64px): o 6º item fica cortado e some. */}
      <ul className="h-[320px] overflow-hidden" aria-live="polite">
        {winners.map((w, i) => (
          <li
            key={w.id}
            className={`overflow-hidden ${w.id === fresh ? 'animate-row-in' : ''} ${i >= VISIBLE ? 'opacity-0 transition-opacity duration-300' : ''}`}
          >
            <div className="grid h-16 grid-cols-[1fr_auto] items-center gap-4 border-b border-border/60 px-4 sm:grid-cols-[1fr_1fr_160px]">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-bg"
                  style={{ background: w.avatarColor }}
                  aria-hidden="true"
                >
                  {w.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{maskName(w.name)}</p>
                  <p className="truncate text-xs text-faint sm:hidden">{w.game}</p>
                </div>
              </div>
              <span className="hidden truncate text-sm text-muted sm:block">{w.game}</span>
              <span className="text-right font-display text-sm font-bold text-gold sm:text-base">+ {formatBRL(w.amount)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
