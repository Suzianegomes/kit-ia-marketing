# VYRA BET — protótipo de front-end

Site de cassino online e apostas esportivas, **somente front-end**, com dados fictícios.
Não há pagamentos, apostas nem jogos reais.

Feito com Vite + React + TypeScript + Tailwind CSS, lucide-react (ícones) e react-router-dom (páginas).

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 20 ou mais recente.

```bash
cd vyra-bet
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

Outros comandos:

- `npm run build`: gera a versão final na pasta `dist/`
- `npm run preview`: abre a versão gerada pelo build

## Onde trocar as imagens

Todas as imagens ficam em `public/images/`. Basta substituir o arquivo mantendo o **mesmo nome**:

| Imagem | Arquivo | Tamanho sugerido |
|---|---|---|
| Banner principal (3 slides) | `public/images/hero-1.png`, `hero-2.png`, `hero-3.png` | 1200 × 900, PNG com fundo transparente |
| Capas dos jogos | `public/images/games/<id-do-jogo>.png` (ex.: `lua-dourada.png`) | 600 × 800 (3:4) |
| Banners Clube VIP e Torneios | `public/images/promos/vip.png`, `torneios.png` | 800 × 600 |
| Cards da página Promoções | `public/images/promos/<id>.png` | 800 × 450 (16:9) |

Se uma imagem não existir, o site mostra um placeholder em gradiente no lugar dela.

## Onde mudar textos e dados

Tudo o que é conteúdo fica em `src/data/`:

- `banners.ts`: slides do carrossel
- `games.ts`: jogos (nome, categoria, imagem, selos "Novo" e "Em alta")
- `matches.ts`: partidas e odds
- `winners.ts`: ganhadores em tempo real
- `promotions.ts`: promoções
- `vip.ts`: níveis VIP e pontos do jogador
- `navigation.ts`: menus

As cores ficam em `tailwind.config.js` (tokens `bg`, `panel`, `border`, `magenta`, `gold`, `green`, `text`, `muted`, `faint`).

## Observações

- O aviso de idade guarda a resposta no `localStorage` (chave `vyra-age-confirmed`). Para vê-lo de novo, limpe os dados do site no navegador.
- O login e o cadastro são fictícios. Depois de entrar, a conta tem um saldo de exemplo de R$ 1.250,00.
- Para testar o cadastro, use um CPF válido (ex.: 529.982.247-25) e uma data de nascimento de alguém com 18 anos ou mais.
