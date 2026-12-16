import { CATEGORIAS } from '../../data/diccionario'
import type { FiltroCategoria } from '../../lib/buscador'
import { cx } from '../ui/cx'

interface FiltroProps {
  activa: FiltroCategoria
  conteos: Record<FiltroCategoria, number>
  onCambiar: (categoria: FiltroCategoria) => void
}

const OPCIONES: { id: FiltroCategoria; nombre: string }[] = [
  { id: 'todas', nombre: 'Todas' },
  ...CATEGORIAS,
]

export function FiltroCategorias({ activa, conteos, onCambiar }: FiltroProps) {
  return (
    <div
      role="group"
      aria-label="Filtrar por categoría"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {OPCIONES.map(({ id, nombre }) => {
        const seleccionada = activa === id
        return (
          <button
            key={id}
            type="button"
            onClick={() => onCambiar(id)}
            aria-pressed={seleccionada}
            className={cx(
              'flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
              seleccionada
                ? 'border-marca-700 bg-marca-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400',
            )}
          >
            {nombre}
            <span
              className={cx(
                'rounded-full px-1.5 text-xs',
                seleccionada ? 'bg-white/20' : 'bg-slate-100 text-slate-500',
              )}
            >
              {conteos[id]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
