import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { heroSlides } from '../data/banners'
import { useApp } from '../context/AppContext'
import ImageWithFallback from './ImageWithFallback'

const INTERVAL = 6000

/** Banner principal em carrossel (3 slides), com troca automática e setas. */
export default function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const { openAuth } = useApp()
  const navigate = useNavigate()
  const count = heroSlides.length

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count])

  useEffect(() => {
    if (paused) return
    const id = window.setTimeout(() => go(index + 1), INTERVAL)
    return () => window.clearTimeout(id)
  }, [index, paused, go])

  return (
    <section
      className="group relative h-[260px] overflow-hidden rounded-2xl border border-border sm:h-[300px] lg:h-[340px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carrossel"
      aria-label="Destaques"
    >
      {heroSlides.map((slide, i) => {
        const active = i === index
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-300 ${active ? 'z-10 opacity-100' : 'pointer-events-none opacity-0'}`}
            style={{ background: slide.background }}
            aria-hidden={!active}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${count}`}
          >
            {/* Área de imagem à direita (troque em public/images/hero-N.png) */}
            <div className="absolute inset-y-0 right-0 w-[60%] sm:w-1/2">
              <ImageWithFallback
                src={slide.image}
                alt=""
                label="Imagem do banner"
                transparent
                colors={['#2A1C48', '#1E1236']}
                className="h-full w-full object-contain object-center opacity-40 sm:opacity-100"
              />
                          </div>

            <div className={`relative z-10 flex h-full max-w-3xl flex-col justify-center gap-3 px-6 sm:px-10 ${active ? 'animate-slide-up' : ''}`}>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold">
                <Sparkles className="h-3.5 w-3.5" /> {slide.eyebrow}
              </span>
              <h1 className="font-display text-[26px] font-extrabold leading-tight text-white min-[400px]:text-3xl sm:text-4xl xl:text-5xl">
                {/* Cada palavra sem quebra interna (evita "BOAS- / VINDAS") */}
                {slide.title.split(' ').map((word, k) => (
                  <span key={k} className="whitespace-nowrap">
                    {word}{' '}
                  </span>
                ))}
              </h1>
              <p className="max-w-sm text-base text-text/90 sm:text-lg">
                {slide.subtitle.split(/(R\$ [\d.,]+)/).map((part, k) =>
                  part.startsWith('R$') ? (
                    <strong key={k} className="text-gold">
                      {part}
                    </strong>
                  ) : (
                    part
                  ),
                )}
              </p>
              <button
                tabIndex={active ? 0 : -1}
                onClick={() => (slide.ctaTo === 'register' ? openAuth('register') : navigate(slide.ctaTo))}
                className="btn-magenta mt-2 w-fit px-6 py-3"
              >
                {slide.cta}
              </button>
            </div>
          </div>
        )
      })}

      <button
        onClick={() => go(index - 1)}
        className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-border bg-bg/70 p-2 text-text opacity-0 transition hover:border-magenta group-hover:opacity-100 sm:block"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => go(index + 1)}
        className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-border bg-bg/70 p-2 text-text opacity-0 transition hover:border-magenta group-hover:opacity-100 sm:block"
        aria-label="Próximo slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-4 left-6 z-20 flex gap-2 sm:left-10">
        {heroSlides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => go(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-gold' : 'w-3 bg-white/30 hover:bg-white/60'}`}
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </section>
  )
}
