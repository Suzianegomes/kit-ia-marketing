import type { LucideIcon } from 'lucide-react'
import { House, Gem, Trophy, Cherry, Spade, CircleDot, Medal, Wallet, Headphones } from 'lucide-react'

export const mainMenu = [
  { label: 'Cassino', to: '/cassino' },
  { label: 'Esportes', to: '/esportes' },
  { label: 'Ao Vivo', to: '/ao-vivo' },
  { label: 'Promoções', to: '/promocoes' },
  { label: 'VIP', to: '/vip' },
]

export interface SideItem {
  label: string
  icon: LucideIcon
  /** Rota de destino. Itens sem rota disparam uma ação (ver Sidebar). */
  to?: string
  action?: 'wallet' | 'support'
}

export const sidebarItems: SideItem[] = [
  { label: 'Início', icon: House, to: '/' },
  { label: 'Cassino', icon: Gem, to: '/cassino' },
  { label: 'Esportes', icon: Trophy, to: '/esportes' },
  { label: 'Slots', icon: Cherry, to: '/cassino?cat=slots' },
  { label: 'Cartas', icon: Spade, to: '/cassino?cat=cartas' },
  { label: 'Roleta', icon: CircleDot, to: '/cassino?cat=roleta' },
  { label: 'Torneios', icon: Medal, to: '/promocoes#torneios' },
  { label: 'Carteira', icon: Wallet, action: 'wallet' },
  { label: 'Suporte', icon: Headphones, action: 'support' },
]
