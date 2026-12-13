import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { BetSelection, Match, Pick } from '../types'

export type AuthMode = 'login' | 'register'

export interface User {
  name: string
  email: string
  balance: number
}

export interface Toast {
  id: number
  message: string
  tone: 'success' | 'info'
}

interface AppState {
  // Autenticação (fictícia)
  user: User | null
  authMode: AuthMode | null
  openAuth: (mode: AuthMode) => void
  closeAuth: () => void
  login: (user: User) => void
  logout: () => void
  debit: (amount: number) => void

  // Cupom de aposta
  selections: BetSelection[]
  slipOpen: boolean
  setSlipOpen: (open: boolean) => void
  toggleSelection: (match: Match, pick: Pick) => void
  removeSelection: (matchId: string) => void
  clearSelections: () => void
  isSelected: (matchId: string, pick: Pick) => boolean

  // Avisos rápidos
  toasts: Toast[]
  notify: (message: string, tone?: Toast['tone']) => void
}

const AppContext = createContext<AppState | null>(null)

function pickLabel(match: Match, pick: Pick) {
  if (pick === '1') return match.home.name
  if (pick === '2') return match.away.name
  return 'Empate'
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [authMode, setAuthMode] = useState<AuthMode | null>(null)
  const [selections, setSelections] = useState<BetSelection[]>([])
  const [slipOpen, setSlipOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])

  const notify = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t.slice(-1), { id, message, tone }])
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800)
  }, [])

  const toggleSelection = useCallback((match: Match, pick: Pick) => {
    const odd = pick === '1' ? match.odds.home : pick === '2' ? match.odds.away : match.odds.draw
    if (odd == null) return
    setSelections((prev) => {
      const same = prev.find((s) => s.matchId === match.id && s.pick === pick)
      if (same) return prev.filter((s) => s !== same)
      const others = prev.filter((s) => s.matchId !== match.id)
      return [
        ...others,
        {
          matchId: match.id,
          pick,
          odd,
          matchLabel: `${match.home.name} x ${match.away.name}`,
          pickLabel: pickLabel(match, pick),
        },
      ]
    })
    setSlipOpen(true)
  }, [])

  const value = useMemo<AppState>(
    () => ({
      user,
      authMode,
      openAuth: (mode) => setAuthMode(mode),
      closeAuth: () => setAuthMode(null),
      login: (u) => {
        setUser(u)
        setAuthMode(null)
      },
      logout: () => setUser(null),
      debit: (amount) => setUser((u) => (u ? { ...u, balance: u.balance - amount } : u)),

      selections,
      slipOpen,
      setSlipOpen,
      toggleSelection,
      removeSelection: (matchId) => setSelections((p) => p.filter((s) => s.matchId !== matchId)),
      clearSelections: () => setSelections([]),
      isSelected: (matchId, pick) => selections.some((s) => s.matchId === matchId && s.pick === pick),

      toasts,
      notify,
    }),
    [user, authMode, selections, slipOpen, toggleSelection, toasts, notify],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp precisa estar dentro de <AppProvider>')
  return ctx
}
