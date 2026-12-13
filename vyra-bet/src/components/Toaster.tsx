import { CheckCircle2, Info } from 'lucide-react'
import { useApp } from '../context/AppContext'

/** Avisos rápidos no canto da tela. */
export default function Toaster() {
  const { toasts } = useApp()
  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-20 z-[80] flex flex-col items-center gap-2 md:bottom-auto md:left-auto md:right-6 md:top-20 md:items-end">
      {toasts.map((t) => (
        <div key={t.id} role="status" className="panel pointer-events-auto flex w-full max-w-sm animate-slide-up items-start gap-2.5 px-3.5 py-2.5 shadow-2xl md:animate-slide-in-right md:gap-3 md:p-4">
          {t.tone === 'success' ? <CheckCircle2 className="h-4 w-4 shrink-0 md:h-5 md:w-5 text-green" /> : <Info className="h-4 w-4 shrink-0 md:h-5 md:w-5 text-gold" />}
          <p className="text-[13px] leading-snug text-text md:text-sm">{t.message}</p>
        </div>
      ))}
    </div>
  )
}
