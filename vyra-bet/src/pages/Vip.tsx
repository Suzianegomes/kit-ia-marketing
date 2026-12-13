import { Crown, Check, Lock } from 'lucide-react'
import { vipLevels, playerPoints } from '../data/vip'
import { useApp } from '../context/AppContext'

export default function Vip() {
  const { user, openAuth } = useApp()
  const current = [...vipLevels].reverse().find((l) => playerPoints >= l.minPoints) ?? vipLevels[0]
  const nextLevel = vipLevels[vipLevels.indexOf(current) + 1]
  const overall = nextLevel ? ((playerPoints - current.minPoints) / (nextLevel.minPoints - current.minPoints)) * 100 : 100

  return (
    <div className="space-y-8">
      <div>
        <h1 className="flex items-center gap-2 font-display text-3xl font-bold">
          <Crown className="h-7 w-7 text-gold" /> Clube VIP
        </h1>
        <p className="mt-1 text-muted">Quanto mais você joga, mais benefícios desbloqueia. Até 15% de cashback toda semana.</p>
      </div>

      <section className="panel relative overflow-hidden p-6" style={{ background: 'radial-gradient(90% 140% at 100% 0%, rgba(245,184,0,0.16), transparent 60%), #1E1236' }}>
        {!user && (
          <p className="mb-4 rounded-xl border border-gold/30 bg-gold/10 px-4 py-2 text-sm text-gold">
            Exemplo de progresso.{' '}
            <button onClick={() => openAuth('register')} className="font-bold underline underline-offset-2">
              Cadastre-se
            </button>{' '}
            para começar a acumular pontos.
          </p>
        )}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-muted">Seu nível atual</p>
            <p className="font-display text-3xl font-extrabold" style={{ color: current.color }}>
              {current.name}
            </p>
          </div>
          <p className="text-sm text-muted">
            <strong className="text-text">{playerPoints.toLocaleString('pt-BR')}</strong>
            {nextLevel && ` / ${nextLevel.minPoints.toLocaleString('pt-BR')} pontos para ${nextLevel.name}`}
          </p>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-bg" role="progressbar" aria-valuenow={Math.round(overall)} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-gradient-to-r from-magenta to-gold transition-[width] duration-700" style={{ width: `${overall}%` }} />
        </div>
        <p className="mt-2 text-xs text-faint">A cada R$ 1 apostado você ganha 1 ponto VIP.</p>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {vipLevels.map((level, i) => {
          const next = vipLevels[i + 1]
          const done = playerPoints >= (next?.minPoints ?? Infinity)
          const isCurrent = level.id === current.id
          const locked = playerPoints < level.minPoints
          const pct = locked ? 0 : done ? 100 : next ? ((playerPoints - level.minPoints) / (next.minPoints - level.minPoints)) * 100 : 100
          return (
            <article
              key={level.id}
              className={`panel flex flex-col gap-4 p-6 transition duration-300 hover:-translate-y-1 ${isCurrent ? 'border-gold/60 shadow-glow-gold' : 'hover:border-magenta/50'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: `${level.color}22`, color: level.color }}>
                    {locked ? <Lock className="h-5 w-5" /> : <Crown className="h-6 w-6" />}
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-bold" style={{ color: level.color }}>
                      {level.name}
                    </h2>
                    <p className="text-xs text-faint">A partir de {level.minPoints.toLocaleString('pt-BR')} pontos</p>
                  </div>
                </div>
                {isCurrent && <span className="rounded-lg bg-gold px-2 py-0.5 text-[10px] font-bold uppercase text-bg">Atual</span>}
              </div>

              <p className="font-display text-4xl font-extrabold text-gold">
                {level.cashback}% <span className="text-base font-semibold text-muted">de cashback</span>
              </p>

              <ul className="flex-1 space-y-2">
                {level.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-green" /> {b}
                  </li>
                ))}
              </ul>

              <div>
                <div className="mb-1 flex justify-between text-xs text-faint">
                  <span>Progresso</span>
                  <span>{Math.round(pct)}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-bg">
                  <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${pct}%`, background: level.color }} />
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
