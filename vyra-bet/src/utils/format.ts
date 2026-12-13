const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** Formata um número como moeda brasileira: 1250 → "R$ 1.250,00". */
export function formatBRL(value: number): string {
  // Intl usa espaço inseparável depois do "R$"; trocamos por espaço comum.
  return brl.format(value).replace(/ /g, ' ')
}

/** Formata odds no padrão brasileiro: 1.85 → "1,85". */
export function formatOdd(value: number): string {
  return value.toFixed(2).replace('.', ',')
}

/** Converte "1.250,50" ou "1250,5" em número. */
export function parseBRL(input: string): number {
  const clean = input.replace(/[^\d,]/g, '').replace(',', '.')
  const n = Number.parseFloat(clean)
  return Number.isFinite(n) ? n : 0
}

/** Máscara de CPF: 12345678901 → "123.456.789-01". */
export function maskCPF(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 11)
  return d
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

/** Validação dos dígitos verificadores do CPF. */
export function isValidCPF(value: string): boolean {
  const cpf = value.replace(/\D/g, '')
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false
  const calc = (len: number) => {
    let sum = 0
    for (let i = 0; i < len; i++) sum += Number(cpf[i]) * (len + 1 - i)
    const rest = (sum * 10) % 11
    return rest === 10 ? 0 : rest
  }
  return calc(9) === Number(cpf[9]) && calc(10) === Number(cpf[10])
}

/** Idade em anos completos a partir de uma data "AAAA-MM-DD". */
export function ageFrom(isoDate: string): number {
  const birth = new Date(isoDate + 'T00:00:00')
  if (Number.isNaN(birth.getTime())) return 0
  const now = new Date()
  let age = now.getFullYear() - birth.getFullYear()
  const m = now.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--
  return age
}

/** Primeiro nome + "***": "Lucas Almeida" → "Lucas***". */
export function maskName(name: string): string {
  return name.split(' ')[0] + '***'
}
