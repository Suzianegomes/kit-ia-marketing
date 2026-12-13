export interface VipLevel {
  id: 'bronze' | 'prata' | 'ouro'
  name: string
  minPoints: number
  cashback: number
  color: string
  benefits: string[]
}

export const vipLevels: VipLevel[] = [
  {
    id: 'bronze', name: 'Bronze', minPoints: 0, cashback: 5, color: '#CD7F32',
    benefits: ['5% de cashback semanal', 'Bônus de aniversário', 'Suporte por chat 24h'],
  },
  {
    id: 'prata', name: 'Prata', minPoints: 5000, cashback: 10, color: '#C0C7D6',
    benefits: ['10% de cashback semanal', 'Saques prioritários', 'Giros grátis mensais', 'Torneios exclusivos'],
  },
  {
    id: 'ouro', name: 'Ouro', minPoints: 20000, cashback: 15, color: '#F5B800',
    benefits: ['15% de cashback semanal', 'Gerente de conta exclusivo', 'Limites de saque maiores', 'Presentes e eventos VIP'],
  },
]

/** Pontos fictícios do jogador logado (para a barra de progresso). */
export const playerPoints = 3450
