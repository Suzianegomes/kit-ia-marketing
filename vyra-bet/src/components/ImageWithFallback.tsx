import { useState } from 'react'

interface Props {
  src: string
  alt: string
  colors?: [string, string]
  className?: string
  /** Texto mostrado no placeholder se a imagem não existir. */
  label?: string
  /** Sem cor de fundo (para PNG transparente). */
  transparent?: boolean
}

/**
 * Mostra a imagem; se o arquivo não existir, desenha um placeholder em gradiente.
 * Assim dá para trocar as imagens em /public/images sem mexer no código.
 */
export default function ImageWithFallback({ src, alt, colors = ['#2A1C48', '#1E1236'], className = '', label, transparent = false }: Props) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-placeholder p-4 text-center ${className}`}
        style={{ backgroundImage: `linear-gradient(160deg, ${colors[0]}, ${colors[1]})` }}
      >
        <span className="font-display text-base font-bold text-white/90 drop-shadow">{label ?? alt}</span>
      </div>
    )
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`${transparent ? '' : 'bg-placeholder'} ${className}`} />
}
