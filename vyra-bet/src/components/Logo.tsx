import { Link } from 'react-router-dom'

/** Logo VYRA BET: "VYRA" branco + "BET" dourado, com lua crescente. */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" aria-label="VYRA BET — página inicial" className={`group inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 drop-shadow-[0_0_6px_rgba(245,184,0,0.55)] transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true">
        <path d="M15.5 2.5a9.5 9.5 0 1 0 6 16.9A7.6 7.6 0 0 1 15.5 2.5z" fill="#F5B800" />
        <circle cx="19" cy="5" r="1.1" fill="#EDE8F7" />
      </svg>
      <span className="font-display text-xl font-bold leading-none tracking-tight">
        <span className="text-white">VYRA</span>
        <span className="text-gold">BET</span>
      </span>
    </Link>
  )
}
