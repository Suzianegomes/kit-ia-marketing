/** Ícones simples de redes sociais e pagamentos (SVG inline, sem dependências). */
type P = { className?: string }

export const InstagramIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const FacebookIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.5v3.4h2.8V22H14V11.9h2.8l.4-3.4H14z" />
  </svg>
)

export const XIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M17.8 3H21l-7 8 8.2 10h-6.4l-5-6.2L5 21H1.8l7.5-8.6L1.5 3H8l4.5 5.7L17.8 3zm-1.1 16.2h1.8L7.4 4.7H5.5l11.2 14.5z" />
  </svg>
)

export const YoutubeIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-3.2.5-4.8s-.1-3.2-.5-4.8zM9.8 15V9l5.7 3-5.7 3z" />
  </svg>
)

export const TiktokIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.3 6.3 0 1 0 5.3 6.2V8.6a7.6 7.6 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.4z" />
  </svg>
)

export const PixIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2.5 7.6 6.9h.9c.9 0 1.7.4 2.4 1l1.1 1.1 1.1-1.1c.6-.6 1.5-1 2.4-1h.9L12 2.5zM5.9 8.6 2.5 12l3.4 3.4h2.6c.5 0 1-.2 1.3-.5l1.2-1.2c.6-.6 1.4-.6 2 0l1.2 1.2c.3.3.8.5 1.3.5h2.6l3.4-3.4-3.4-3.4h-2.6c-.5 0-1 .2-1.3.5L13 9.3c-.6.6-1.4.6-2 0L9.8 8.1c-.3-.3-.8-.5-1.3-.5H5.9zm1.7 8.5L12 21.5l4.4-4.4h-.9c-.9 0-1.7-.4-2.4-1L12 15l-1.1 1.1c-.6.6-1.5 1-2.4 1h-.9z" />
  </svg>
)

export const MastercardIcon = ({ className }: P) => (
  <svg viewBox="0 0 32 20" className={className} aria-hidden="true">
    <circle cx="12" cy="10" r="7" fill="#EB001B" />
    <circle cx="20" cy="10" r="7" fill="#F79E1B" fillOpacity="0.9" />
  </svg>
)
