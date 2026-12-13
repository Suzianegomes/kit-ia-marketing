import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, type LucideIcon } from 'lucide-react'

interface Props {
  icon: LucideIcon
  title: string
  linkTo?: string
  linkLabel?: string
  right?: ReactNode
  iconClass?: string
}

export default function SectionHeader({ icon: Icon, title, linkTo, linkLabel = 'Ver todos', right, iconClass = 'text-gold' }: Props) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <h2 className="section-title flex items-center gap-2">
        <Icon className={`h-5 w-5 ${iconClass}`} /> {title}
      </h2>
      {right}
      {linkTo && (
        <Link to={linkTo} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-muted transition hover:text-gold">
          {linkLabel} <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  )
}
