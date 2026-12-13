import { useCountdown } from '../hooks/useCountdown'

const pad = (n: number) => String(n).padStart(2, '0')

/** Contagem regressiva em blocos: dias, horas, minutos e segundos. */
export default function Countdown({ target }: { target: Date }) {
  const { days, hours, minutes, seconds } = useCountdown(target)
  const parts = [
    { v: days, l: 'dias' },
    { v: hours, l: 'horas' },
    { v: minutes, l: 'min' },
    { v: seconds, l: 'seg' },
  ]
  return (
    <div className="flex gap-2" role="timer" aria-label={`Termina em ${days} dias, ${hours} horas, ${minutes} minutos e ${seconds} segundos`}>
      {parts.map((p) => (
        <div key={p.l} className="flex w-14 flex-col items-center rounded-xl border border-gold/30 bg-bg/70 py-1.5">
          <span className="font-display text-lg font-bold tabular-nums text-gold">{pad(p.v)}</span>
          <span className="text-[10px] uppercase tracking-wide text-faint">{p.l}</span>
        </div>
      ))}
    </div>
  )
}
