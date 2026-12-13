import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="font-display text-6xl font-extrabold text-gold">404</p>
      <h1 className="font-display text-2xl font-bold">Página não encontrada</h1>
      <p className="text-muted">A página que você procura não existe ou mudou de lugar.</p>
      <Link to="/" className="btn-magenta">
        Voltar ao início
      </Link>
    </div>
  )
}
