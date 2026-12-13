import type { LucideIcon } from 'lucide-react'
import { CircleDot, Cherry, Dices, Rocket, Spade, Radio, Goal } from 'lucide-react'
import type { CategoryId } from '../types'

export interface Category {
  id: CategoryId
  label: string
  icon: LucideIcon
}

export const categories: Category[] = [
  { id: 'roleta', label: 'Roleta', icon: CircleDot },
  { id: 'slots', label: 'Slots', icon: Cherry },
  { id: 'dados', label: 'Dados', icon: Dices },
  { id: 'crash', label: 'Crash', icon: Rocket },
  { id: 'cartas', label: 'Cartas', icon: Spade },
  { id: 'ao-vivo', label: 'Ao Vivo', icon: Radio },
  { id: 'futebol', label: 'Futebol', icon: Goal },
]
