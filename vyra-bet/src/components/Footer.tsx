import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CreditCard, Landmark, Bitcoin, ShieldCheck, ScanBarcode } from 'lucide-react'
import Logo from './Logo'
import { useApp } from '../context/AppContext'
import { FacebookIcon, InstagramIcon, MastercardIcon, PixIcon, TiktokIcon, XIcon, YoutubeIcon } from './BrandIcons'

const columns: { title: string; links: { label: string; to?: string }[] }[] = [
  {
    title: 'Sobre nós',
    links: [{ label: 'Quem somos' }, { label: 'Termos e condições' }, { label: 'Política de privacidade' }, { label: 'Jogo Responsável', to: '/jogo-responsavel' }],
  },
  {
    title: 'Cassino',
    links: [
      { label: 'Slots', to: '/cassino?cat=slots' },
      { label: 'Roleta', to: '/cassino?cat=roleta' },
      { label: 'Cartas', to: '/cassino?cat=cartas' },
      { label: 'Crash', to: '/cassino?cat=crash' },
      { label: 'Cassino Ao Vivo', to: '/cassino?cat=ao-vivo' },
    ],
  },
  {
    title: 'Esportes',
    links: [{ label: 'Futebol', to: '/esportes' }, { label: 'Basquete', to: '/esportes' }, { label: 'Tênis', to: '/esportes' }, { label: 'Ao Vivo', to: '/ao-vivo' }],
  },
  {
    title: 'Suporte',
    links: [{ label: 'Central de ajuda' }, { label: 'Fale conosco' }, { label: 'Como depositar' }, { label: 'Como sacar' }],
  },
]

const socials = [
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'Facebook', Icon: FacebookIcon },
  { label: 'X', Icon: XIcon },
  { label: 'YouTube', Icon: YoutubeIcon },
  { label: 'TikTok', Icon: TiktokIcon },
]

export default function Footer() {
  const { notify } = useApp()
  const soon = () => notify('Página fictícia — disponível na versão final.', 'info')
  const linkCls = 'text-sm text-muted transition hover:text-gold'

  return (
    <footer className="mt-16 border-t border-border bg-[#0E0720]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_3fr]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm text-faint">Cassino online e apostas esportivas com a energia da noite. Protótipo com dados fictícios.</p>
            <div className="flex gap-2">
              {socials.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    soon()
                  }}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-panel text-muted transition hover:border-magenta hover:text-white hover:shadow-glow-magenta"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="mb-3 font-display text-sm font-bold uppercase tracking-wide text-text">{col.title}</h3>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        <Link to={l.to} className={linkCls}>
                          {l.label}
                        </Link>
                      ) : (
                        <button onClick={soon} className={linkCls}>
                          {l.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-faint">Formas de pagamento</p>
            <div className="flex flex-wrap gap-2">
              <PayBadge>
                <PixIcon className="h-4 w-4 text-[#32BCAD]" /> Pix
              </PayBadge>
              <PayBadge>
                <span className="font-display text-sm font-extrabold italic tracking-tight text-[#E8EEFF]">VISA</span>
              </PayBadge>
              <PayBadge>
                <MastercardIcon className="h-4 w-6" /> Mastercard
              </PayBadge>
              <PayBadge>
                <CreditCard className="h-4 w-4" /> Cartão
              </PayBadge>
              <PayBadge>
                <ScanBarcode className="h-4 w-4" /> Boleto
              </PayBadge>
              <PayBadge>
                <Landmark className="h-4 w-4" /> TED
              </PayBadge>
              <PayBadge>
                <Bitcoin className="h-4 w-4 text-[#F7931A]" /> Cripto
              </PayBadge>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-magenta font-display text-sm font-extrabold text-magenta">18+</span>
            <div className="text-sm">
              <p className="flex items-center gap-1.5 font-semibold text-text">
                <ShieldCheck className="h-4 w-4 text-green" /> Jogue com responsabilidade.
              </p>
              <p className="text-muted">Proibido para menores de 18 anos.</p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-faint">© 2026 VYRA BET. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

function PayBadge({ children }: { children: ReactNode }) {
  return <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-panel px-3 text-xs font-semibold text-muted">{children}</span>
}
