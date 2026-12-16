import { ArrowLeft } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PREGUNTAS } from '../../data/preguntas'
import { RAMOS } from '../../data/ramos'
import { recomendarPorRamo } from '../../lib/recomendador'
import type { RamoId, Respuestas, Termino } from '../../types'
import { Button } from '../ui/Button'
import { BarraProgreso } from './BarraProgreso'
import { PasoPregunta } from './PasoPregunta'
import { Resultado } from './Resultado'
import { SelectorRamo } from './SelectorRamo'

const irArriba = () => window.scrollTo({ top: 0 })

export function Simulador({ onVerTermino }: { onVerTermino: (termino: Termino) => void }) {
  const [ramo, setRamo] = useState<RamoId | null>(null)
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState<Respuestas>({})

  const preguntas = ramo ? PREGUNTAS[ramo] : []
  const terminado = ramo !== null && paso >= preguntas.length

  const recomendacion = useMemo(
    () => (terminado && ramo ? recomendarPorRamo(ramo, respuestas) : null),
    [terminado, ramo, respuestas],
  )

  const elegirRamo = (id: RamoId) => {
    setRamo(id)
    setPaso(0)
    setRespuestas({})
    irArriba()
  }

  const responder = (opcionId: string) => {
    setRespuestas((prev) => ({ ...prev, [preguntas[paso].id]: opcionId }))
    setPaso((p) => p + 1)
    irArriba()
  }

  const volver = () => {
    if (paso === 0) setRamo(null)
    else setPaso((p) => p - 1)
  }

  const probarOtroEscenario = () => {
    setPaso(0)
    setRespuestas({})
    irArriba()
  }

  const cambiarRamo = () => {
    setRamo(null)
    irArriba()
  }

  if (!ramo) return <SelectorRamo onElegir={elegirRamo} />

  const nombreRamo = RAMOS.find((r) => r.id === ramo)?.nombre ?? ''

  if (recomendacion) {
    return (
      <Resultado
        recomendacion={recomendacion}
        nombreRamo={nombreRamo}
        preguntas={preguntas}
        respuestas={respuestas}
        onProbarOtroEscenario={probarOtroEscenario}
        onCambiarRamo={cambiarRamo}
        onVerTermino={onVerTermino}
      />
    )
  }

  const pregunta = preguntas[paso]

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Button variante="fantasma" onClick={volver} className="-ml-3">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Volver
        </Button>
        <span className="text-sm font-semibold text-marca-700">Seguro de {nombreRamo.toLowerCase()}</span>
      </div>
      <BarraProgreso actual={paso + 1} total={preguntas.length} />
      <div className="mt-8">
        <PasoPregunta
          key={pregunta.id}
          pregunta={pregunta}
          seleccionada={respuestas[pregunta.id]}
          onResponder={responder}
        />
      </div>
    </div>
  )
}
