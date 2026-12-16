import { Calculator, FileText, MessageCircle } from 'lucide-react'
import { CATEGORIAS } from '../../data/diccionario'
import type { Termino } from '../../types'
import { Badge } from '../ui/Badge'
import { ICONO_CATEGORIA } from '../ui/iconos'

export function TarjetaTermino({ termino }: { termino: Termino }) {
  const Icono = ICONO_CATEGORIA[termino.categoria]
  const categoria = CATEGORIAS.find((c) => c.id === termino.categoria)?.nombre

  return (
    <article
      id={`termino-${termino.id}`}
      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <header className="flex items-start justify-between gap-3 px-5 pt-5">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-slate-900">{termino.termino}</h3>
          {termino.sinonimos && termino.sinonimos.length > 0 && (
            <p className="mt-0.5 text-xs text-slate-500">También: {termino.sinonimos.join(', ')}</p>
          )}
        </div>
        <Badge tono={termino.categoria}>
          <Icono className="h-3 w-3" aria-hidden />
          {categoria}
        </Badge>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <section>
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <FileText className="h-3.5 w-3.5" aria-hidden />
            Cómo aparece en la póliza
          </h4>
          <p className="mt-1.5 border-l-2 border-slate-200 pl-3 text-sm text-slate-600 italic">
            {termino.tecnica}
          </p>
        </section>

        <section className="rounded-xl bg-marca-50 p-4">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-marca-800">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden />
            En criollo
          </h4>
          <p className="mt-1.5 text-[0.95rem] leading-relaxed font-medium text-slate-900">
            {termino.criollo}
          </p>
        </section>

        <section className="mt-auto rounded-xl border border-dashed border-amber-300 bg-amber-50/60 p-4">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-800">
            <Calculator className="h-3.5 w-3.5" aria-hidden />
            Ejemplo
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{termino.ejemplo}</p>
        </section>
      </div>
    </article>
  )
}
