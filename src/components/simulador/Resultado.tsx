import {
  ArrowRight,
  BookOpen,
  CircleCheck,
  ListChecks,
  MessageCircle,
  RotateCcw,
  Shuffle,
  ShieldCheck,
} from 'lucide-react'
import { DICCIONARIO } from '../../data/diccionario'
import type { Pregunta, Recomendacion, Respuestas, Termino } from '../../types'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

interface ResultadoProps {
  recomendacion: Recomendacion
  nombreRamo: string
  preguntas: Pregunta[]
  respuestas: Respuestas
  onProbarOtroEscenario: () => void
  onCambiarRamo: () => void
  onVerTermino: (termino: Termino) => void
}

export function Resultado({
  recomendacion,
  nombreRamo,
  preguntas,
  respuestas,
  onProbarOtroEscenario,
  onCambiarRamo,
  onVerTermino,
}: ResultadoProps) {
  const { cobertura, motivos, alternativa } = recomendacion
  const terminos = cobertura.terminosRelacionados
    .map((id) => DICCIONARIO.find((t) => t.id === id))
    .filter((t): t is Termino => t !== undefined)

  return (
    <section className="animar-entrada space-y-4" aria-labelledby="titulo-resultado">
      {/* Recomendación principal */}
      <div className="rounded-3xl bg-gradient-to-br from-marca-700 to-marca-900 p-6 text-white shadow-lg sm:p-8">
        <p className="flex items-center gap-2 text-sm font-medium text-marca-100">
          <ShieldCheck className="h-4 w-4" aria-hidden />
          Seguro de {nombreRamo.toLowerCase()} · Te recomendamos
        </p>
        <h1 id="titulo-resultado" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {cobertura.nombre}
        </h1>
        <p className="mt-2 text-base text-marca-50 sm:text-lg">{cobertura.resumen}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {cobertura.incluye.map((item) => (
            <li
              key={item}
              className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Por qué */}
        <Card>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <MessageCircle className="h-5 w-5 text-marca-600" aria-hidden />
            Por qué te conviene
          </h2>
          <p className="mt-3 text-slate-700">{cobertura.porQue}</p>
          {motivos.length > 0 && (
            <>
              <h3 className="mt-5 text-sm font-semibold text-slate-900">En tu caso:</h3>
              <ul className="mt-2 space-y-2">
                {motivos.map((motivo) => (
                  <li key={motivo} className="flex gap-2 text-sm text-slate-700">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-marca-600" aria-hidden />
                    {motivo}
                  </li>
                ))}
              </ul>
            </>
          )}
        </Card>

        {/* Checklist */}
        <Card className="border-amber-200 bg-amber-50/60">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <ListChecks className="h-5 w-5 text-amber-600" aria-hidden />
            Qué mirar antes de contratar
          </h2>
          <ol className="mt-4 space-y-4">
            {cobertura.checklist.map((punto, i) => (
              <li key={punto} className="flex gap-3 text-sm text-slate-700">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber-500 text-xs font-bold text-white">
                  {i + 1}
                </span>
                {punto}
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* Términos relacionados */}
      {terminos.length > 0 && (
        <Card>
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <BookOpen className="h-5 w-5 text-marca-600" aria-hidden />
            Palabras que vas a encontrar en tu póliza
          </h2>
          <p className="mt-1 text-sm text-slate-500">Tocá una para ver qué significa en criollo.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {terminos.map((termino) => (
              <button
                key={termino.id}
                type="button"
                onClick={() => onVerTermino(termino)}
                className="inline-flex items-center gap-1 rounded-full border border-marca-200 bg-marca-50 px-3 py-1.5 text-sm font-medium text-marca-800 transition hover:border-marca-500 hover:bg-marca-100"
              >
                {termino.termino}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            ))}
          </div>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {/* Alternativa */}
        {alternativa && (
          <Card>
            <Badge tono="general">También podrías considerar</Badge>
            <h2 className="mt-3 text-lg font-bold text-slate-900">{alternativa.nombre}</h2>
            <p className="mt-1 text-sm text-slate-600">{alternativa.resumen}</p>
          </Card>
        )}

        {/* Respuestas */}
        <Card className={alternativa ? '' : 'md:col-span-2'}>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Tus respuestas
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            {preguntas.map((pregunta) => {
              const opcion = pregunta.opciones.find((o) => o.id === respuestas[pregunta.id])
              return (
                <div key={pregunta.id}>
                  <dt className="text-slate-500">{pregunta.titulo}</dt>
                  <dd className="font-medium text-slate-900">{opcion?.etiqueta}</dd>
                </div>
              )
            })}
          </dl>
        </Card>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
        <Button onClick={onProbarOtroEscenario}>
          <RotateCcw className="h-4 w-4" aria-hidden />
          Probar otro escenario
        </Button>
        <Button variante="secundario" onClick={onCambiarRamo}>
          <Shuffle className="h-4 w-4" aria-hidden />
          Cambiar de seguro
        </Button>
      </div>
    </section>
  )
}
