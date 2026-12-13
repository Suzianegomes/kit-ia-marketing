import type { Match, Team } from '../types'

/** Partidas fictícias (placares e odds inventados). */
const t = (name: string, short: string, color: string): Team => ({ name, short, color })

export const matches: Match[] = [
  {
    id: 'm1', sport: 'Futebol', league: 'Brasileirão Série A', live: true,
    home: t('Flamengo', 'FLA', '#C8102E'), away: t('Palmeiras', 'PAL', '#006437'),
    score: [2, 1], minute: "67'", odds: { home: 1.45, draw: 4.2, away: 6.5 },
  },
  {
    id: 'm2', sport: 'Futebol', league: 'Brasileirão Série A', live: true,
    home: t('Corinthians', 'COR', '#3A3A3A'), away: t('São Paulo', 'SAO', '#E4002B'),
    score: [0, 0], minute: "23'", odds: { home: 2.6, draw: 3.1, away: 2.85 },
  },
  {
    id: 'm3', sport: 'Futebol', league: 'Premier League', live: true,
    home: t('Liverpool', 'LIV', '#C8102E'), away: t('Arsenal', 'ARS', '#EF0107'),
    score: [1, 2], minute: "81'", odds: { home: 5.75, draw: 3.9, away: 1.6 },
  },
  {
    id: 'm4', sport: 'Basquete', league: 'NBB', live: true,
    home: t('Franca', 'FRA', '#1D4ED8'), away: t('Flamengo', 'FLA', '#C8102E'),
    score: [68, 64], minute: '3º Q', odds: { home: 1.7, draw: null, away: 2.1 },
  },
  {
    id: 'm5', sport: 'Futebol', league: 'Brasileirão Série A', live: false,
    home: t('Grêmio', 'GRE', '#0D80BF'), away: t('Internacional', 'INT', '#E30613'),
    startTime: 'Hoje, 21:30', odds: { home: 2.4, draw: 3.2, away: 2.95 },
  },
  {
    id: 'm6', sport: 'Futebol', league: 'Brasileirão Série A', live: false,
    home: t('Atlético-MG', 'CAM', '#2B2B2B'), away: t('Cruzeiro', 'CRU', '#0033A0'),
    startTime: 'Amanhã, 16:00', odds: { home: 2.1, draw: 3.3, away: 3.4 },
  },
  {
    id: 'm7', sport: 'Futebol', league: 'La Liga', live: false,
    home: t('Real Madrid', 'RMA', '#FEBE10'), away: t('Barcelona', 'BAR', '#A50044'),
    startTime: 'Sáb, 17:00', odds: { home: 2.25, draw: 3.6, away: 2.9 },
  },
  {
    id: 'm8', sport: 'Tênis', league: 'ATP Finals', live: false,
    home: t('J. Fonseca', 'FON', '#16A34A'), away: t('C. Alcaraz', 'ALC', '#DC2626'),
    startTime: 'Hoje, 18:00', odds: { home: 3.1, draw: null, away: 1.35 },
  },
  {
    id: 'm9', sport: 'Vôlei', league: 'Superliga', live: false,
    home: t('Sada Cruzeiro', 'SAD', '#0033A0'), away: t('Minas', 'MIN', '#1E3A8A'),
    startTime: 'Dom, 19:00', odds: { home: 1.55, draw: null, away: 2.35 },
  },
  {
    id: 'm10', sport: 'Futebol', league: 'Champions League', live: false,
    home: t('Man. City', 'MCI', '#6CABDD'), away: t('Bayern', 'BAY', '#DC052D'),
    startTime: 'Ter, 17:00', odds: { home: 2.0, draw: 3.75, away: 3.3 },
  },
]

export const liveMatches = matches.filter((m) => m.live)
