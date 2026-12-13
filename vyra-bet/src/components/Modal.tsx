import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface Props {
  open: boolean
  onClose?: () => void
  children: ReactNode
  labelledBy?: string
  className?: string
}

/** Janela modal com fundo escurecido, fecha com Esc ou clique fora (se onClose existir). */
export default function Modal({ open, onClose, children, labelledBy, className = '' }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose?.()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
      <div className="absolute inset-0 animate-fade-in bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={`panel relative max-h-[92vh] w-full animate-slide-up overflow-y-auto rounded-b-none p-6 shadow-2xl sm:max-w-md sm:rounded-2xl ${className}`}>
        {onClose && (
          <button onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 rounded-lg p-1.5 text-muted transition hover:bg-border hover:text-text">
            <X className="h-5 w-5" />
          </button>
        )}
        {children}
      </div>
    </div>
  )
}
