import { Check, Lightbulb } from 'lucide-react'
import type { Pregunta } from '../../types'
import { cx } from '../ui/cx'

interface PasoPreguntaProps {
  pregunta: Pregunta
  seleccionada?: string
  onResponder: (opcionId: string) => void
}

export function PasoPregunta({ pregunta, seleccionada, onResponder }: PasoPreguntaProps) {
  return (
    <fieldset className="animar-entrada">
      <legend className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {pregunta.titulo}
      </legend>

      {pregunta.ayuda && (
        <p className="mt-3 flex gap-2 text-sm text-slate-600">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden />
          {pregunta.ayuda}
        </p>
      )}

      <div className="mt-6 grid gap-3">
        {pregunta.opciones.map((opcion) => {
          const activa = seleccionada === opcion.id
          return (
            <button
              key={opcion.id}
              type="button"
              onClick={() => onResponder(opcion.id)}
              aria-pressed={activa}
              className={cx(
                'flex w-full items-center gap-4 rounded-2xl border-2 bg-white p-4 text-left transition sm:p-5',
                activa
                  ? 'border-marca-600 bg-marca-50'
                  : 'border-slate-200 hover:border-marca-500 hover:bg-slate-50',
              )}
            >
              <span
                className={cx(
                  'grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition',
                  activa ? 'border-marca-600 bg-marca-600 text-white' : 'border-slate-300',
                )}
                aria-hidden
              >
                {activa && <Check className="h-4 w-4" />}
              </span>
              <span>
                <span className="block font-semibold text-slate-900">{opcion.etiqueta}</span>
                {opcion.detalle && (
                  <span className="mt-0.5 block text-sm text-slate-500">{opcion.detalle}</span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
