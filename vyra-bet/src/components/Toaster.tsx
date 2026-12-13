import { CheckCircle2, Info } from 'lucide-react'
import { useApp } from '../context/AppContext'

/** Avisos rápidos no canto da tela. */
export default function Toaster() {
  const { toasts } = useApp()
  return (
    <div className="pointer-events-none fixed inset-x-4 top-20 z-[80] flex flex-col items-end gap-2 sm:left-auto sm:right-6">
      {toasts.map((t) => (
        <div key={t.id} role="status" className="panel pointer-events-auto flex w-full max-w-sm animate-slide-in-right items-start gap-3 p-4 shadow-2xl">
          {t.tone === 'success' ? <CheckCircle2 className="h-5 w-5 shrink-0 text-green" /> : <Info className="h-5 w-5 shrink-0 text-gold" />}
          <p className="text-sm text-text">{t.message}</p>
        </div>
      ))}
    </div>
  )
}
