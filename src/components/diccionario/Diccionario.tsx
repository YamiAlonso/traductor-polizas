import { SearchX } from 'lucide-react'
import { useMemo } from 'react'
import { CATEGORIAS, DICCIONARIO } from '../../data/diccionario'
import { buscarTerminos, type FiltroCategoria } from '../../lib/buscador'
import { Button } from '../ui/Button'
import { BuscadorTerminos } from './BuscadorTerminos'
import { FiltroCategorias } from './FiltroCategorias'
import { TarjetaTermino } from './TarjetaTermino'

interface DiccionarioProps {
  consulta: string
  categoria: FiltroCategoria
  onConsulta: (consulta: string) => void
  onCategoria: (categoria: FiltroCategoria) => void
}

export function Diccionario({ consulta, categoria, onConsulta, onCategoria }: DiccionarioProps) {
  const resultados = useMemo(
    () => buscarTerminos(DICCIONARIO, consulta, categoria),
    [consulta, categoria],
  )

  // Los contadores reflejan la búsqueda actual en cada categoría.
  const conteos = useMemo(() => {
    const porTexto = buscarTerminos(DICCIONARIO, consulta)
    const base = { todas: porTexto.length } as Record<FiltroCategoria, number>
    for (const c of CATEGORIAS) base[c.id] = porTexto.filter((t) => t.categoria === c.id).length
    return base
  }, [consulta])

  const limpiar = () => {
    onConsulta('')
    onCategoria('todas')
  }

  return (
    <section className="animar-entrada" aria-labelledby="titulo-diccionario">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-marca-700">
          Traductor de letra chica
        </p>
        <h1
          id="titulo-diccionario"
          className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
        >
          Lo que dice tu póliza, en criollo
        </h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">
          {DICCIONARIO.length} términos del seguro argentino: cómo aparecen en el contrato, qué
          significan para tu bolsillo y un ejemplo con números.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-3xl space-y-4">
        <BuscadorTerminos valor={consulta} onCambiar={onConsulta} />
        <FiltroCategorias activa={categoria} conteos={conteos} onCambiar={onCategoria} />
      </div>

      <p className="mt-6 text-sm text-slate-500" aria-live="polite">
        {resultados.length === 1 ? '1 término' : `${resultados.length} términos`}
      </p>

      {resultados.length > 0 ? (
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {resultados.map((termino) => (
            <TarjetaTermino key={termino.id} termino={termino} />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <SearchX className="mx-auto h-10 w-10 text-slate-300" aria-hidden />
          <p className="mt-3 font-semibold text-slate-900">No encontramos ese término</p>
          <p className="mt-1 text-sm text-slate-500">
            Probá con otra palabra o un sinónimo (por ejemplo, "deducible" en vez de "franquicia").
          </p>
          <Button variante="secundario" onClick={limpiar} className="mt-5">
            Ver todos los términos
          </Button>
        </div>
      )}
    </section>
  )
}
