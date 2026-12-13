export interface Promotion {
  id: string
  tag: string
  title: string
  description: string
  cta: string
  image: string
  colors: [string, string]
}

/** Promoções fictícias. Imagens em public/images/promos/<id>.png (sugestão: 800x500). */
export const promotions: Promotion[] = [
  {
    id: 'boas-vindas', tag: 'Novos jogadores', title: 'Bônus de Boas-Vindas',
    description: '100% até R$ 1.500 no primeiro depósito. Rollover de 30x em jogos de cassino.',
    cta: 'Quero meu bônus', image: '/images/promos/boas-vindas.png', colors: ['#E0218A', '#2A1046'],
  },
  {
    id: 'giros-sexta', tag: 'Toda sexta', title: '50 Giros Grátis',
    description: 'Deposite a partir de R$ 50 na sexta-feira e ganhe 50 giros na Lua Dourada.',
    cta: 'Ativar', image: '/images/promos/giros-sexta.png', colors: ['#F5B800', '#3A1F4A'],
  },
  {
    id: 'cashback', tag: 'Semanal', title: 'Cashback de até 15%',
    description: 'Receba parte das suas perdas da semana de volta, de acordo com o seu nível VIP.',
    cta: 'Ver níveis', image: '/images/promos/cashback.png', colors: ['#34D399', '#1C1B4A'],
  },
  {
    id: 'odds-turbinadas', tag: 'Esportes', title: 'Odds Turbinadas',
    description: 'Cotações aumentadas em jogos selecionados do Brasileirão e da Champions.',
    cta: 'Apostar', image: '/images/promos/odds-turbinadas.png', colors: ['#22D3EE', '#1E1236'],
  },
  {
    id: 'indique', tag: 'Indicação', title: 'Indique e Ganhe R$ 50',
    description: 'Convide um amigo maior de 18 anos. Quando ele fizer o primeiro depósito, vocês dois ganham.',
    cta: 'Convidar', image: '/images/promos/indique.png', colors: ['#7C3AED', '#2A1C48'],
  },
  {
    id: 'multipla', tag: 'Esportes', title: 'Múltipla Premiada',
    description: 'Monte uma múltipla com 5 seleções ou mais e ganhe até 25% a mais no retorno.',
    cta: 'Montar múltipla', image: '/images/promos/multipla.png', colors: ['#F97316', '#3B0764'],
  },
]
