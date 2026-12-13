import { ShieldCheck, Wallet, Clock, Ban, AlertTriangle, LifeBuoy } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const sections: { icon: LucideIcon; title: string; body: string[] }[] = [
  {
    icon: Wallet,
    title: 'Limites de depósito',
    body: [
      'Defina quanto você pode depositar por dia, semana ou mês. Ao atingir o limite, novos depósitos ficam bloqueados até o fim do período.',
      'Reduzir um limite vale na hora. Aumentar ou remover um limite só passa a valer depois de 24 horas, para você ter tempo de pensar.',
    ],
  },
  {
    icon: Clock,
    title: 'Pausa (tempo de intervalo)',
    body: [
      'Precisa dar um tempo? Pause sua conta por 24 horas, 7 dias ou 30 dias. Durante a pausa não é possível jogar, apostar nem depositar.',
      'Você também pode ativar lembretes de sessão, que avisam quanto tempo você está jogando.',
    ],
  },
  {
    icon: Ban,
    title: 'Autoexclusão',
    body: [
      'Se sentir que perdeu o controle, você pode se autoexcluir por 6 meses, 1 ano ou por tempo indeterminado. Nesse período, a conta fica fechada e não é possível reabri-la.',
      'Recomendamos também usar ferramentas de bloqueio de sites de apostas no celular e no computador.',
    ],
  },
]

const signs = [
  'Apostar mais do que planejou ou do que pode perder.',
  'Tentar recuperar perdas apostando ainda mais.',
  'Esconder de familiares e amigos quanto tempo ou dinheiro gasta.',
  'Pegar dinheiro emprestado ou deixar contas para apostar.',
  'Sentir ansiedade ou irritação quando não está jogando.',
]

export default function ResponsibleGaming() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="panel p-6 md:p-8" style={{ background: 'radial-gradient(90% 140% at 100% 0%, rgba(52,211,153,0.14), transparent 60%), #1E1236' }}>
        <h1 className="flex items-center gap-3 font-display text-3xl font-bold">
          <ShieldCheck className="h-8 w-8 text-green" /> Jogo Responsável
        </h1>
        <p className="mt-3 text-muted">
          Apostar deve ser uma forma de diversão, nunca uma maneira de ganhar dinheiro ou resolver problemas financeiros. Na VYRA BET você tem ferramentas
          para manter o controle, e pode usá-las a qualquer momento na área da sua conta.
        </p>
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-magenta/40 bg-magenta/10 p-3 text-sm">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-magenta font-display text-xs font-extrabold text-magenta">18+</span>
          Proibido para menores de 18 anos. Pedimos documento e confirmação de idade no cadastro.
        </div>
      </div>

      <div className="grid gap-4">
        {sections.map((s) => (
          <section key={s.title} className="panel p-6">
            <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold">
              <s.icon className="h-5 w-5 text-gold" /> {s.title}
            </h2>
            <div className="space-y-2 text-muted">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="panel p-6">
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold">
          <AlertTriangle className="h-5 w-5 text-magenta" /> Sinais de alerta
        </h2>
        <ul className="space-y-2">
          {signs.map((s) => (
            <li key={s} className="flex items-start gap-2 text-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-magenta" /> {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel p-6">
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold">
          <LifeBuoy className="h-5 w-5 text-green" /> Onde buscar ajuda
        </h2>
        <div className="space-y-2 text-muted">
          <p>
            <strong className="text-text">CVV — Centro de Valorização da Vida:</strong> ligue 188 (gratuito, 24 horas) ou acesse cvv.org.br.
          </p>
          <p>
            <strong className="text-text">Jogadores Anônimos:</strong> grupos de apoio gratuitos para quem quer parar de jogar.
          </p>
          <p>
            <strong className="text-text">SUS / CAPS:</strong> os Centros de Atenção Psicossocial oferecem acompanhamento gratuito.
          </p>
        </div>
      </section>
    </div>
  )
}
