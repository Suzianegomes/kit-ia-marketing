import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import ImageWithFallback from './ImageWithFallback'

interface Props {
  icon: LucideIcon
  eyebrow: string
  title: string
  highlight: string
  cta: string
  onCta: () => void
  image: string
  tone?: 'magenta' | 'gold'
  children?: ReactNode
}

/** Banner promocional (Clube VIP, Torneios...). Imagem à direita em public/images/promos. */
export default function PromoBanner({ icon: Icon, eyebrow, title, highlight, cta, onCta, image, tone = 'magenta', children }: Props) {
  const gradient =
    tone === 'gold'
      ? 'radial-gradient(120% 120% at 100% 0%, rgba(245,184,0,0.28) 0%, rgba(30,18,54,0) 55%), #1E1236'
      : 'radial-gradient(120% 120% at 100% 0%, rgba(224,33,138,0.32) 0%, rgba(30,18,54,0) 55%), #1E1236'

  return (
    <article
      className={`group relative flex min-h-[240px] overflow-hidden rounded-2xl border border-border transition duration-300 hover:-translate-y-0.5 ${
        tone === 'gold' ? 'hover:border-gold/60 hover:shadow-glow-gold' : 'hover:border-magenta/60 hover:shadow-glow-magenta'
      }`}
      style={{ background: gradient }}
    >
      <div className="relative z-10 flex flex-1 flex-col justify-center gap-3 p-6 sm:max-w-[62%]">
        <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${tone === 'gold' ? 'text-gold' : 'text-magenta'}`}>
          <Icon className="h-4 w-4" /> {eyebrow}
        </span>
        <h3 className="font-display text-2xl font-extrabold leading-tight text-white">{title}</h3>
        <p className="text-muted">
          <span className="text-lg font-bold text-gold">{highlight}</span>
        </p>
        {children}
        <button onClick={onCta} className={`${tone === 'gold' ? 'btn-gold' : 'btn-magenta'} mt-1 w-fit`}>
          {cta}
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 hidden w-[42%] sm:block">
        <ImageWithFallback src={image} alt="" label="Imagem" className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1236] to-transparent" />
      </div>
    </article>
  )
}
