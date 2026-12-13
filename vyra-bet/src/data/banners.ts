/**
 * Slides do carrossel da home.
 * Imagens em public/images/hero-1.png, hero-2.png, hero-3.png (sugestão: 1200x900).
 */
export interface HeroSlide {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  cta: string
  ctaTo: string
  image: string
  /** Gradiente de fundo do slide (CSS). */
  background: string
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'boas-vindas',
    eyebrow: 'Exclusivo para novos jogadores',
    title: 'BÔNUS DE BOAS-VINDAS',
    subtitle: '100% até R$ 1.500 no primeiro depósito',
    cta: 'QUERO MEU BÔNUS',
    ctaTo: 'register',
    image: '/images/hero-1.png',
    background: 'radial-gradient(120% 140% at 85% 30%, #5B1A6E 0%, #2A1046 45%, #1E1236 100%)',
  },
  {
    id: 'giros',
    eyebrow: 'Toda sexta-feira',
    title: '50 GIROS GRÁTIS',
    subtitle: 'Deposite a partir de R$ 50 e gire na Lua Dourada',
    cta: 'QUERO MEU BÔNUS',
    ctaTo: '/promocoes',
    image: '/images/hero-2.png',
    background: 'radial-gradient(120% 140% at 85% 30%, #6B4A00 0%, #3A1F4A 50%, #1E1236 100%)',
  },
  {
    id: 'odds',
    eyebrow: 'Esportes',
    title: 'ODDS TURBINADAS',
    subtitle: 'Cotações aumentadas nos clássicos do Brasileirão',
    cta: 'APOSTAR AGORA',
    ctaTo: '/esportes',
    image: '/images/hero-3.png',
    background: 'radial-gradient(120% 140% at 85% 30%, #0F5B4A 0%, #1C1B4A 50%, #1E1236 100%)',
  },
]
