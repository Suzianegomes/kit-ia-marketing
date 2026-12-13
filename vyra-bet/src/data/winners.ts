import type { Winner } from '../types'
import { games } from './games'

const names = [
  'Lucas', 'Mariana', 'Pedro', 'Juliana', 'Rafael', 'Camila', 'Bruno', 'Larissa',
  'Thiago', 'Fernanda', 'Gabriel', 'Beatriz', 'Felipe', 'Amanda', 'Diego', 'Patrícia',
  'Rodrigo', 'Aline', 'Matheus', 'Letícia',
]
const avatarColors = ['#E0218A', '#F5B800', '#34D399', '#7C3AED', '#22D3EE', '#F97316']

let counter = 0
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)]

/** Gera um ganhador fictício aleatório. */
export function randomWinner(): Winner {
  counter += 1
  // Valores entre R$ 50 e R$ 25.000, com mais chance de valores menores.
  const amount = Math.round((50 + Math.random() ** 3 * 24950) * 100) / 100
  return {
    id: `w-${Date.now()}-${counter}`,
    name: pick(names),
    game: pick(games).name,
    amount,
    avatarColor: pick(avatarColors),
  }
}

export const initialWinners: Winner[] = [
  { id: 'w-a', name: 'Lucas', game: 'Lua Dourada', amount: 4820.5, avatarColor: '#E0218A' },
  { id: 'w-b', name: 'Mariana', game: 'Fênix', amount: 1250, avatarColor: '#F5B800' },
  { id: 'w-c', name: 'Pedro', game: 'Roleta Ao Vivo', amount: 9300, avatarColor: '#34D399' },
  { id: 'w-d', name: 'Juliana', game: 'Dragão de Jade', amount: 615.8, avatarColor: '#7C3AED' },
  { id: 'w-e', name: 'Rafael', game: 'Samurai', amount: 2140.25, avatarColor: '#22D3EE' },
]
