import { LayoutGrid } from 'lucide-react'
import { categories } from '../data/categories'
import type { CategoryId } from '../types'

interface Props {
  selected: CategoryId | null
  onChange: (id: CategoryId | null) => void
  /** Mostra o chip "Todos" no início. */
  showAll?: boolean
}

/** Linha de categorias em chips com ícone. Clicar no chip ativo remove o filtro. */
export default function CategoryChips({ selected, onChange, showAll = false }: Props) {
  const chip = (active: boolean) =>
    `inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition duration-200 ${
      active
        ? 'border-magenta bg-magenta text-white shadow-glow-magenta'
        : 'border-border bg-panel text-muted hover:border-magenta/50 hover:text-text'
    }`

  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:flex-wrap sm:px-0" role="toolbar" aria-label="Categorias">
      {showAll && (
        <button className={chip(selected === null)} onClick={() => onChange(null)} aria-pressed={selected === null}>
          <LayoutGrid className="h-4 w-4" /> Todos
        </button>
      )}
      {categories.map((c) => {
        const active = selected === c.id
        return (
          <button key={c.id} className={chip(active)} onClick={() => onChange(active ? null : c.id)} aria-pressed={active}>
            <c.icon className="h-4 w-4" /> {c.label}
          </button>
        )
      })}
    </div>
  )
}
