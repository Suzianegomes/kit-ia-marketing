import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Flame, Radio, Trophy, Crown, Medal } from 'lucide-react'
import HeroCarousel from '../components/HeroCarousel'
import CategoryChips from '../components/CategoryChips'
import GameCard from '../components/GameCard'
import MatchCard from '../components/MatchCard'
import WinnersFeed from '../components/WinnersFeed'
import PromoBanner from '../components/PromoBanner'
import Countdown from '../components/Countdown'
import SectionHeader from '../components/SectionHeader'
import { games, popularGames } from '../data/games'
import { liveMatches } from '../data/matches'
import { categories } from '../data/categories'
import { nextSundayEnd } from '../hooks/useCountdown'
import type { CategoryId } from '../types'

const tournamentEnd = nextSundayEnd()

export default function Home() {
  const [category, setCategory] = useState<CategoryId | null>(null)
  const navigate = useNavigate()

  // Sem filtro: os 6 populares. Com filtro: até 6 jogos da categoria.
  const shown = useMemo(() => (category ? games.filter((g) => g.categories.includes(category)).slice(0, 6) : popularGames), [category])
  const categoryLabel = categories.find((c) => c.id === category)?.label

  return (
    <div className="space-y-10">
      <HeroCarousel />

      <CategoryChips selected={category} onChange={setCategory} />

      <section aria-labelledby="populares">
        <SectionHeader
          icon={Flame}
          iconClass="text-magenta"
          title={category ? `Jogos de ${categoryLabel}` : 'Jogos Populares'}
          linkTo={category ? `/cassino?cat=${category}` : '/cassino'}
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {shown.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeader icon={Radio} iconClass="text-green" title="Ao Vivo" linkTo="/ao-vivo" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {liveMatches.slice(0, 3).map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          icon={Trophy}
          title="Ganhadores em Tempo Real"
          right={
            <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-green">
              <span className="h-2 w-2 animate-live-pulse rounded-full bg-green" /> atualizando
            </span>
          }
        />
        <WinnersFeed />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <PromoBanner
          icon={Crown}
          eyebrow="Clube VIP"
          title="CLUBE VIP"
          highlight="Até 15% de Cashback"
          cta="Saiba mais"
          onCta={() => navigate('/vip')}
          image="/images/promos/vip.png"
          tone="gold"
        />
        <PromoBanner
          icon={Medal}
          eyebrow="Torneios"
          title="TORNEIOS"
          highlight="Prêmios de até R$ 100.000"
          cta="Participar"
          onCta={() => navigate('/promocoes#torneios')}
          image="/images/promos/torneios.png"
        >
          <div>
            <p className="mb-1.5 text-xs text-faint">Termina em</p>
            <Countdown target={tournamentEnd} />
          </div>
        </PromoBanner>
      </section>
    </div>
  )
}
