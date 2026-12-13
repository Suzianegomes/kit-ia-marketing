import type { Match, Pick, Team } from '../types'
import { useApp } from '../context/AppContext'
import { formatOdd } from '../utils/format'

interface Props {
  match: Match
  /** "card" para a home (vertical) e "row" para a lista da página de Esportes. */
  variant?: 'card' | 'row'
}

function TeamBadge({ team }: { team: Team }) {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold text-white ring-2 ring-white/10"
      style={{ background: team.color }}
      aria-hidden="true"
    >
      {team.short}
    </span>
  )
}

export function LiveBadge({ minute }: { minute?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60" />
        <span className="relative inline-flex h-2 w-2 animate-live-pulse rounded-full bg-live" />
      </span>
      AO VIVO {minute && <span className="text-text">{minute}</span>}
    </span>
  )
}

/** Card de partida com placar e botões de odds (1, X, 2). */
export default function MatchCard({ match, variant = 'card' }: Props) {
  const { toggleSelection, isSelected } = useApp()

  const odds: { pick: Pick; label: string; value: number | null }[] = [
    { pick: '1', label: '1', value: match.odds.home },
    { pick: 'X', label: 'X', value: match.odds.draw },
    { pick: '2', label: '2', value: match.odds.away },
  ]

  const oddButtons = (
    <div className="grid grid-cols-3 gap-2">
      {odds.map((o) => {
        const selected = isSelected(match.id, o.pick)
        const disabled = o.value == null
        return (
          <button
            key={o.pick}
            disabled={disabled}
            onClick={() => toggleSelection(match, o.pick)}
            aria-pressed={selected}
            aria-label={disabled ? 'Sem empate' : `Apostar ${o.label} com odd ${formatOdd(o.value!)}`}
            className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-sm transition duration-200 ${
              selected
                ? 'border-magenta bg-magenta text-white shadow-glow-magenta'
                : 'border-border bg-bg text-text hover:border-gold/60 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border'
            }`}
          >
            <span className={`text-xs font-semibold ${selected ? 'text-white/80' : 'text-faint'}`}>{o.label}</span>
            <span className={`font-bold ${selected ? 'text-white' : 'text-gold'}`}>{disabled ? '–' : formatOdd(o.value!)}</span>
          </button>
        )
      })}
    </div>
  )

  const status = match.live ? <LiveBadge minute={match.minute} /> : <span className="text-xs font-semibold text-muted">{match.startTime}</span>

  if (variant === 'row') {
    return (
      <article className="panel grid animate-fade-in gap-3 p-4 transition hover:border-magenta/40 md:grid-cols-[1fr_minmax(0,300px)] md:items-center md:gap-6">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-3 text-xs text-faint">
            {status}
            <span className="truncate">
              {match.sport} · {match.league}
            </span>
          </div>
          {[match.home, match.away].map((team, i) => (
            <div key={team.name} className="flex items-center justify-between gap-3 py-0.5">
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: team.color }} />
                <span className="truncate font-semibold">{team.name}</span>
              </span>
              {match.score && <span className="font-display text-lg font-bold">{match.score[i]}</span>}
            </div>
          ))}
        </div>
        {oddButtons}
      </article>
    )
  }

  return (
    <article className="panel flex animate-fade-in flex-col gap-4 p-4 transition duration-300 hover:border-magenta/40">
      <header className="flex items-center justify-between gap-2">
        <span className="truncate text-xs font-medium text-faint">{match.league}</span>
        {status}
      </header>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
          <TeamBadge team={match.home} />
          <span className="w-full truncate text-sm font-semibold">{match.home.name}</span>
        </div>
        <div className="font-display text-3xl font-bold tabular-nums text-white">
          {match.score ? `${match.score[0]} - ${match.score[1]}` : 'x'}
        </div>
        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
          <TeamBadge team={match.away} />
          <span className="w-full truncate text-sm font-semibold">{match.away.name}</span>
        </div>
      </div>
      {oddButtons}
    </article>
  )
}
