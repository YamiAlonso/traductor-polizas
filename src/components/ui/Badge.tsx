import type { ReactNode } from 'react'
import type { CategoriaTermino } from '../../types'
import { cx } from './cx'

type Tono = CategoriaTermino | 'marca'

const TONOS: Record<Tono, string> = {
  marca: 'bg-marca-50 text-marca-800 ring-marca-200',
  general: 'bg-slate-100 text-slate-700 ring-slate-200',
  auto: 'bg-sky-50 text-sky-800 ring-sky-200',
  hogar: 'bg-amber-50 text-amber-800 ring-amber-200',
  viaje: 'bg-violet-50 text-violet-800 ring-violet-200',
}

export function Badge({ tono = 'marca', children }: { tono?: Tono; children: ReactNode }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset',
        TONOS[tono],
      )}
    >
      {children}
    </span>
  )
}
