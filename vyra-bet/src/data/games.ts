import type { Game } from '../types'

/**
 * Jogos fictícios. As imagens ficam em public/images/games/<id>.png
 * (proporção 3:4, ex.: 600x800). Para trocar, basta substituir o arquivo.
 */
const img = (id: string) => `/images/games/${id}.png`
const P = 'VYRA Originals'

export const games: Game[] = [
  // Jogos populares (aparecem na home)
  { id: 'lua-dourada', name: 'Lua Dourada', provider: P, categories: ['slots'], image: img('lua-dourada'), popular: true, hot: true, colors: ['#F5B800', '#5B2A86'] },
  { id: 'dragao-de-jade', name: 'Dragão de Jade', provider: P, categories: ['slots'], image: img('dragao-de-jade'), popular: true, colors: ['#10B981', '#1E3A5F'] },
  { id: 'farao', name: 'Faraó', provider: P, categories: ['slots'], image: img('farao'), popular: true, colors: ['#E8A317', '#7A3E0E'] },
  { id: 'fenix', name: 'Fênix', provider: P, categories: ['crash'], image: img('fenix'), popular: true, hot: true, colors: ['#FF5A36', '#7A0F3F'] },
  { id: 'tesouro', name: 'Tesouro', provider: P, categories: ['dados'], image: img('tesouro'), popular: true, colors: ['#F5B800', '#0F5257'] },
  { id: 'samurai', name: 'Samurai', provider: P, categories: ['cartas'], image: img('samurai'), popular: true, isNew: true, colors: ['#E0218A', '#1B1B3A'] },

  // Catálogo completo
  { id: 'roleta-estelar', name: 'Roleta Estelar', provider: P, categories: ['roleta'], image: img('roleta-estelar'), colors: ['#7C3AED', '#120A24'] },
  { id: 'roleta-ao-vivo', name: 'Roleta Ao Vivo', provider: P, categories: ['roleta', 'ao-vivo'], image: img('roleta-ao-vivo'), hot: true, colors: ['#DC2626', '#1F0F2E'] },
  { id: 'roleta-relampago', name: 'Roleta Relâmpago', provider: P, categories: ['roleta'], image: img('roleta-relampago'), isNew: true, colors: ['#FACC15', '#312E81'] },
  { id: 'mega-dados', name: 'Mega Dados', provider: P, categories: ['dados'], image: img('mega-dados'), colors: ['#34D399', '#3B0764'] },
  { id: 'dados-da-sorte', name: 'Dados da Sorte', provider: P, categories: ['dados', 'ao-vivo'], image: img('dados-da-sorte'), colors: ['#22D3EE', '#4C1D95'] },
  { id: 'foguete-vyra', name: 'Foguete VYRA', provider: P, categories: ['crash'], image: img('foguete-vyra'), hot: true, colors: ['#E0218A', '#0B1E4D'] },
  { id: 'cometa', name: 'Cometa', provider: P, categories: ['crash'], image: img('cometa'), colors: ['#60A5FA', '#1E1236'] },
  { id: 'blackjack-lunar', name: 'Blackjack Lunar', provider: P, categories: ['cartas'], image: img('blackjack-lunar'), colors: ['#059669', '#0F172A'] },
  { id: 'baccarat-real', name: 'Baccarat Real', provider: P, categories: ['cartas', 'ao-vivo'], image: img('baccarat-real'), colors: ['#B91C1C', '#2A1C48'] },
  { id: 'poquer-noturno', name: 'Pôquer Noturno', provider: P, categories: ['cartas'], image: img('poquer-noturno'), colors: ['#6366F1', '#111827'] },
  { id: 'roda-da-fortuna', name: 'Roda da Fortuna', provider: P, categories: ['ao-vivo'], image: img('roda-da-fortuna'), isNew: true, colors: ['#F59E0B', '#831843'] },
  { id: 'penalti-de-ouro', name: 'Pênalti de Ouro', provider: P, categories: ['futebol'], image: img('penalti-de-ouro'), hot: true, colors: ['#16A34A', '#F5B800'] },
  { id: 'gol-de-placa', name: 'Gol de Placa', provider: P, categories: ['futebol'], image: img('gol-de-placa'), colors: ['#22C55E', '#14532D'] },
  { id: 'craque-crash', name: 'Craque Crash', provider: P, categories: ['futebol', 'crash'], image: img('craque-crash'), isNew: true, colors: ['#34D399', '#7A0F3F'] },
  { id: 'frutas-neon', name: 'Frutas Neon', provider: P, categories: ['slots'], image: img('frutas-neon'), colors: ['#EC4899', '#065F46'] },
  { id: 'joias-da-noite', name: 'Joias da Noite', provider: P, categories: ['slots'], image: img('joias-da-noite'), colors: ['#A855F7', '#0E7490'] },
  { id: 'coruja-mistica', name: 'Coruja Mística', provider: P, categories: ['slots'], image: img('coruja-mistica'), colors: ['#8B5CF6', '#422006'] },
]

export const popularGames = games.filter((g) => g.popular)
