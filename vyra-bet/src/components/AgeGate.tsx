import { useState } from 'react'
import { ShieldAlert } from 'lucide-react'
import Modal from './Modal'
import Logo from './Logo'

const KEY = 'vyra-age-confirmed'

/** Aviso de idade na primeira visita. A resposta fica salva no localStorage. */
export default function AgeGate() {
  const [answer, setAnswer] = useState<string | null>(() => {
    try {
      return localStorage.getItem(KEY)
    } catch {
      return null
    }
  })

  const reply = (value: 'sim' | 'nao') => {
    try {
      localStorage.setItem(KEY, value)
    } catch {
      /* sem localStorage: vale só nesta visita */
    }
    setAnswer(value)
  }

  if (answer === 'sim') return null

  if (answer === 'nao') {
    return (
      <div className="fixed inset-0 z-[70] flex animate-fade-in flex-col items-center justify-center gap-4 bg-bg p-6 text-center">
        <Logo />
        <ShieldAlert className="h-14 w-14 text-magenta" />
        <h1 className="font-display text-2xl font-bold">Acesso não permitido</h1>
        <p className="max-w-md text-muted">
          A VYRA BET é proibida para menores de 18 anos. Se você está passando por dificuldades, converse com alguém de confiança ou ligue
          para o CVV no número 188 (gratuito, 24 horas).
        </p>
      </div>
    )
  }

  return (
    <Modal open labelledBy="age-title" className="text-center">
      <div className="flex flex-col items-center gap-4">
        <Logo />
        <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-gold/10 font-display text-xl font-extrabold text-gold">
          18+
        </span>
        <h2 id="age-title" className="font-display text-2xl font-bold">
          Você tem 18 anos ou mais?
        </h2>
        <p className="text-sm text-muted">Este site contém jogos e apostas. Para continuar, confirme a sua idade.</p>
        <div className="grid w-full grid-cols-2 gap-3 pt-2">
          <button onClick={() => reply('nao')} className="btn-ghost py-3">
            Não
          </button>
          <button onClick={() => reply('sim')} className="btn-magenta py-3">
            Sim
          </button>
        </div>
        <p className="text-xs text-faint">Jogue com responsabilidade.</p>
      </div>
    </Modal>
  )
}
