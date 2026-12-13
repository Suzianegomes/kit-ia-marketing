import { Play, Flame, Sparkles } from 'lucide-react'
import type { Game } from '../types'
import { useApp } from '../context/AppContext'
import ImageWithFallback from './ImageWithFallback'

/** Card vertical de jogo. No hover (ou toque) aparecem os botões "Jogar" e "Demo". */
export default function GameCard({ game }: { game: Game }) {
  const { user, openAuth, notify } = useApp()

  const play = () => {
    if (!user) {
      openAuth('login')
      return
    }
    notify(`Abrindo ${game.name}… (protótipo: nenhum jogo real é carregado)`, 'info')
  }

  const demo = () => notify(`Modo demo de ${game.name} — diversão sem dinheiro (protótipo).`, 'info')

  return (
    <article className="group animate-fade-in" tabIndex={0} aria-label={game.name}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-placeholder transition duration-300 group-hover:-translate-y-1 group-hover:border-magenta/70 group-hover:shadow-glow-card group-focus-within:border-magenta/70">
        <ImageWithFallback src={game.image} alt={game.name} colors={game.colors} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />

        {(game.hot || game.isNew) && (
          <span
            className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
              game.hot ? 'bg-magenta text-white' : 'bg-gold text-bg'
            }`}
          >
            {game.hot ? <Flame className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
            {game.hot ? 'Em alta' : 'Novo'}
          </span>
        )}

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-bg/75 p-3 opacity-0 backdrop-blur-[2px] transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
          <button onClick={play} className="btn-magenta w-full max-w-[140px] translate-y-2 transition duration-200 group-hover:translate-y-0">
            <Play className="h-4 w-4 fill-current" /> Jogar
          </button>
          <button onClick={demo} className="btn-ghost w-full max-w-[140px] translate-y-2 py-1.5 text-xs transition duration-200 group-hover:translate-y-0">
            Demo
          </button>
        </div>
      </div>
      <h3 className="mt-2 truncate text-sm font-semibold text-text">{game.name}</h3>
      <p className="text-xs text-faint">{game.provider}</p>
    </article>
  )
}
