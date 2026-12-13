import { Gift, Medal, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ImageWithFallback from '../components/ImageWithFallback'
import Countdown from '../components/Countdown'
import { promotions } from '../data/promotions'
import { nextSundayEnd } from '../hooks/useCountdown'
import { useApp } from '../context/AppContext'
import { formatBRL } from '../utils/format'

const tournamentEnd = nextSundayEnd()

const leaderboard = [
  { pos: 1, name: 'Lucas***', points: 48210, prize: 40000 },
  { pos: 2, name: 'Camila***', points: 45980, prize: 25000 },
  { pos: 3, name: 'Rafael***', points: 41120, prize: 15000 },
  { pos: 4, name: 'Beatriz***', points: 37400, prize: 10000 },
  { pos: 5, name: 'Diego***', points: 33015, prize: 5000 },
]

export default function Promotions() {
  const { openAuth, user, notify } = useApp()
  const navigate = useNavigate()

  const act = (id: string) => {
    if (id === 'cashback') return navigate('/vip')
    if (id === 'odds-turbinadas' || id === 'multipla') return navigate('/esportes')
    if (!user) return openAuth('register')
    notify('Promoção ativada! (protótipo)')
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="flex items-center gap-2 font-display text-3xl font-bold">
          <Gift className="h-7 w-7 text-magenta" /> Promoções
        </h1>
        <p className="mt-1 text-muted">Bônus, giros e torneios. Leia sempre os termos de cada oferta.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {promotions.map((p) => (
          <article key={p.id} className="panel group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-magenta/60 hover:shadow-glow-card">
            <div className="relative aspect-[16/9] overflow-hidden">
              <ImageWithFallback src={p.image} alt={p.title} colors={p.colors} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute left-3 top-3 rounded-lg bg-bg/80 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-gold backdrop-blur">{p.tag}</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h2 className="font-display text-lg font-bold">{p.title}</h2>
              <p className="flex-1 text-sm text-muted">{p.description}</p>
              <button onClick={() => act(p.id)} className="btn-magenta mt-2 w-full">
                {p.cta}
              </button>
            </div>
          </article>
        ))}
      </div>

      <section id="torneios" className="scroll-mt-24">
        <div className="panel overflow-hidden" style={{ background: 'radial-gradient(100% 120% at 100% 0%, rgba(245,184,0,0.18), transparent 60%), #1E1236' }}>
          <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                <Medal className="h-4 w-4" /> Torneio semanal
              </span>
              <h2 className="font-display text-3xl font-extrabold">Corrida da Lua Cheia</h2>
              <p className="text-muted">
                Jogue os VYRA Originals, acumule pontos a cada rodada e dispute <strong className="text-gold">{formatBRL(100000)}</strong> em prêmios.
              </p>
              <div>
                <p className="mb-1.5 text-xs text-faint">Termina em</p>
                <Countdown target={tournamentEnd} />
              </div>
              <p className="flex items-center gap-2 text-sm text-muted">
                <Users className="h-4 w-4" /> 2.384 participantes
              </p>
              <button onClick={() => (user ? notify('Inscrição confirmada no torneio! (protótipo)') : openAuth('register'))} className="btn-gold">
                Participar
              </button>
            </div>
            <div className="rounded-2xl border border-border bg-bg/60">
              <div className="grid grid-cols-[40px_1fr_auto_auto] gap-3 border-b border-border px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-faint">
                <span>#</span>
                <span>Jogador</span>
                <span className="hidden text-right sm:block">Pontos</span>
                <span className="text-right">Prêmio</span>
              </div>
              {leaderboard.map((r) => (
                <div key={r.pos} className="grid grid-cols-[40px_1fr_auto_auto] items-center gap-3 border-b border-border/60 px-4 py-3 last:border-0">
                  <span className={`font-display font-bold ${r.pos === 1 ? 'text-gold' : r.pos <= 3 ? 'text-text' : 'text-faint'}`}>{r.pos}º</span>
                  <span className="font-semibold">{r.name}</span>
                  <span className="hidden text-right text-sm text-muted sm:block">{r.points.toLocaleString('pt-BR')}</span>
                  <span className="text-right font-bold text-gold">{formatBRL(r.prize)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
