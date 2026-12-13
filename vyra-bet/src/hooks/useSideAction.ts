import { useApp } from '../context/AppContext'
import { formatBRL } from '../utils/format'

/** Ações dos itens de navegação sem rota (Carteira e Suporte). */
export function useSideAction() {
  const { user, openAuth, notify } = useApp()
  return (action?: 'wallet' | 'support') => {
    if (action === 'wallet') {
      if (!user) openAuth('login')
      else notify(`Saldo disponível: ${formatBRL(user.balance)} (protótipo, sem depósitos reais)`, 'info')
    }
    if (action === 'support') notify('Suporte 24h: o chat estará disponível na versão final.', 'info')
  }
}
