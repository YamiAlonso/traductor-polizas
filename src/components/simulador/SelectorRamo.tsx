import { ChevronRight } from 'lucide-react'
import { RAMOS } from '../../data/ramos'
import type { RamoId } from '../../types'
import { ICONO_CATEGORIA } from '../ui/iconos'

export function SelectorRamo({ onElegir }: { onElegir: (ramo: RamoId) => void }) {
  return (
    <section className="animar-entrada" aria-labelledby="titulo-selector">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-marca-700">
          Recomendador de coberturas
        </p>
        <h1
          id="titulo-selector"
          className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
        >
          ¿Qué seguro te conviene?
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          Respondé 4 preguntas y te decimos qué cobertura tiene sentido para vos, por qué, y qué
          revisar antes de firmar. Sin vueltas.
        </p>
      </div>

      <h2 className="mt-10 mb-4 text-center text-base font-semibold text-slate-700">
        ¿Qué querés asegurar?
      </h2>
      <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {RAMOS.map((ramo) => {
          const Icono = ICONO_CATEGORIA[ramo.id]
          return (
            <li key={ramo.id}>
              <button
                type="button"
                onClick={() => onElegir(ramo.id)}
                className="group flex h-full w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-marca-500 hover:shadow-md sm:flex-col sm:items-start"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-marca-50 text-marca-700 transition-colors group-hover:bg-marca-700 group-hover:text-white">
                  <Icono className="h-6 w-6" aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between text-lg font-bold text-slate-900">
                    {ramo.nombre}
                    <ChevronRight
                      className="h-5 w-5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-marca-700"
                      aria-hidden
                    />
                  </span>
                  <span className="mt-1 block text-sm text-slate-600">{ramo.descripcion}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
