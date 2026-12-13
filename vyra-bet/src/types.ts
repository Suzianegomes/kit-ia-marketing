export type CategoryId =
  | 'roleta'
  | 'slots'
  | 'dados'
  | 'crash'
  | 'cartas'
  | 'ao-vivo'
  | 'futebol'

export interface Game {
  id: string
  name: string
  provider: string
  categories: CategoryId[]
  image: string
  popular?: boolean
  isNew?: boolean
  hot?: boolean
  /** Cores do placeholder (usadas se a imagem não carregar). */
  colors: [string, string]
}

export type Pick = '1' | 'X' | '2'

export interface Team {
  name: string
  short: string
  color: string
}

export interface Match {
  id: string
  sport: 'Futebol' | 'Basquete' | 'Tênis' | 'Vôlei'
  league: string
  home: Team
  away: Team
  live: boolean
  score?: [number, number]
  /** Ex.: "67'" ou "3º Q" */
  minute?: string
  /** Ex.: "Hoje, 21:30" */
  startTime?: string
  odds: { home: number; draw: number | null; away: number }
}

export interface BetSelection {
  matchId: string
  pick: Pick
  odd: number
  matchLabel: string
  pickLabel: string
}

export interface Winner {
  id: string
  name: string
  game: string
  amount: number
  avatarColor: string
}
