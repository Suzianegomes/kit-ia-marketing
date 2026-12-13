import { useState } from 'react'
import { Ticket, Trash2, X, CheckCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatBRL, formatOdd, parseBRL } from '../utils/format'

const QUICK = [10, 20, 50, 100]
const MIN_STAKE = 1

interface Props {
  /** "drawer": painel lateral flutuante. "inline": coluna fixa (página de Esportes). */
  variant?: 'drawer' | 'inline'
}

/** Cupom de aposta: seleções, valor, retorno estimado e botão "Fazer aposta". */
export default function BetSlip({ variant = 'drawer' }: Props) {
  const { selections, removeSelection, clearSelections, slipOpen, setSlipOpen, user, openAuth, notify, debit } = useApp()
  const [stakeText, setStakeText] = useState('10,00')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const stake = parseBRL(stakeText)
  const totalOdd = selections.reduce((acc, s) => acc * s.odd, 1)
  const estimated = selections.length ? stake * totalOdd : 0

  const placeBet = () => {
    setError('')
    if (!user) {
      notify('Entre na sua conta para fazer a aposta.', 'info')
      openAuth('login')
      return
    }
    if (stake < MIN_STAKE) return setError(`O valor mínimo é ${formatBRL(MIN_STAKE)}.`)
    if (stake > user.balance) return setError('Saldo insuficiente para esta aposta.')
    debit(stake)
    setSuccess(true)
    notify(`Aposta de ${formatBRL(stake)} feita! Retorno estimado: ${formatBRL(estimated)}.`)
    window.setTimeout(() => {
      setSuccess(false)
      clearSelections()
    }, 1600)
  }

  const body = (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="flex items-center gap-2 font-display font-bold">
          <Ticket className="h-5 w-5 text-gold" /> Cupom de aposta
          {selections.length > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-magenta px-1.5 text-xs text-white">{selections.length}</span>
          )}
        </h2>
        <div className="flex items-center gap-1">
          {selections.length > 0 && (
            <button onClick={clearSelections} className="rounded-lg p-1.5 text-faint transition hover:bg-border hover:text-text" aria-label="Limpar cupom" title="Limpar cupom">
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          {variant === 'drawer' && (
            <button onClick={() => setSlipOpen(false)} className="rounded-lg p-1.5 text-faint transition hover:bg-border hover:text-text" aria-label="Fechar cupom">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </header>

      {success ? (
        <div className="flex flex-1 animate-fade-in flex-col items-center justify-center gap-3 p-6 text-center">
          <CheckCircle2 className="h-12 w-12 text-green" />
          <p className="font-display text-lg font-bold">Aposta confirmada!</p>
          <p className="text-sm text-muted">Boa sorte! (aposta fictícia)</p>
        </div>
      ) : selections.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
          <Ticket className="h-10 w-10 text-faint" />
          <p className="text-sm text-muted">Clique em uma odd para adicionar ao cupom.</p>
        </div>
      ) : (
        <>
          <ul className="flex-1 space-y-2 overflow-y-auto p-4">
            {selections.map((s) => (
              <li key={s.matchId} className="animate-slide-up rounded-xl border border-border bg-bg p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs text-faint">{s.matchLabel}</p>
                    <p className="mt-0.5 font-semibold">
                      {s.pickLabel} <span className="text-xs font-normal text-faint">({s.pick === 'X' ? 'Empate' : `Resultado ${s.pick}`})</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gold">{formatOdd(s.odd)}</span>
                    <button onClick={() => removeSelection(s.matchId)} className="rounded p-1 text-faint transition hover:text-magenta" aria-label="Remover seleção">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="space-y-3 border-t border-border p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">{selections.length > 1 ? `Múltipla (${selections.length} seleções)` : 'Simples'}</span>
              <span className="text-muted">
                Odd total <strong className="text-gold">{formatOdd(totalOdd)}</strong>
              </span>
            </div>

            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-muted">Valor da aposta</span>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-faint">R$</span>
                <input
                  value={stakeText}
                  onChange={(e) => setStakeText(e.target.value.replace(/[^\d,.]/g, ''))}
                  onBlur={() => setStakeText(formatBRL(stake).replace('R$ ', ''))}
                  inputMode="decimal"
                  className="input pl-11 font-semibold"
                  aria-label="Valor da aposta em reais"
                />
              </div>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {QUICK.map((v) => (
                <button key={v} onClick={() => setStakeText(formatBRL(v).replace('R$ ', ''))} className="rounded-lg border border-border bg-bg py-1.5 text-xs font-semibold text-muted transition hover:border-gold/60 hover:text-gold">
                  R$ {v}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-xl bg-bg px-4 py-3">
              <span className="text-sm text-muted">Retorno estimado</span>
              <span className="font-display text-lg font-bold text-green">{formatBRL(estimated)}</span>
            </div>
            {error && <p className="text-sm text-magenta">{error}</p>}
            <button onClick={placeBet} className="btn-magenta w-full py-3 text-base">
              Fazer aposta
            </button>
            <p className="text-center text-[11px] text-faint">Protótipo: nenhuma aposta real é registrada.</p>
          </div>
        </>
      )}
    </div>
  )

  if (variant === 'inline') {
    return <aside className="panel sticky top-24 h-[calc(100vh-8rem)] max-h-[640px] overflow-hidden">{body}</aside>
  }

  return (
    <>
      {/* Botão flutuante quando o cupom está fechado */}
      {!slipOpen && selections.length > 0 && (
        <button
          onClick={() => setSlipOpen(true)}
          className="btn-magenta fixed bottom-20 right-4 z-40 animate-slide-up rounded-full px-5 py-3 shadow-glow-magenta md:bottom-6"
        >
          <Ticket className="h-5 w-5" /> Cupom ({selections.length})
        </button>
      )}
      {slipOpen && (
        <div className="fixed inset-0 z-50 md:inset-auto md:bottom-0 md:right-0 md:top-16">
          <div className="absolute inset-0 animate-fade-in bg-black/60 md:hidden" onClick={() => setSlipOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] animate-slide-up overflow-hidden rounded-t-2xl border border-border bg-panel shadow-2xl md:relative md:inset-auto md:h-full md:max-h-none md:w-[360px] md:animate-slide-in-right md:rounded-none md:border-y-0 md:border-r-0">
            <div className="h-[85vh] md:h-full">{body}</div>
          </div>
        </div>
      )}
    </>
  )
}
