import { COBERTURAS } from '../data/coberturas'
import { PREGUNTAS } from '../data/preguntas'
import { REGLAS } from '../data/reglas'
import type {
  Cobertura,
  MatrizReglas,
  Pregunta,
  PuntajeCobertura,
  RamoId,
  Recomendacion,
  Regla,
  Respuestas,
} from '../types'

/** Cantidad máxima de motivos personalizados que se muestran. */
const MAX_MOTIVOS = 3

export interface FuentesRecomendador {
  preguntas: Pregunta[]
  coberturas: Cobertura[]
  reglas: MatrizReglas
}

/** Arma las fuentes de datos de un ramo a partir de los archivos de `/data`. */
export function fuentesDeRamo(ramo: RamoId): FuentesRecomendador {
  return {
    preguntas: PREGUNTAS[ramo],
    coberturas: COBERTURAS.filter((c) => c.ramo === ramo),
    reglas: REGLAS[ramo],
  }
}

/**
 * Motor de recomendación: función pura, sin dependencias de React.
 *
 * 1. Suma los puntos que cada respuesta aporta a cada cobertura.
 * 2. Ordena por puntaje; ante empate gana la más protectora
 *    (la que aparece después en el catálogo).
 * 3. Devuelve los motivos de las respuestas que más aportaron a la ganadora.
 */
export function recomendar(
  respuestas: Respuestas,
  { preguntas, coberturas, reglas }: FuentesRecomendador,
): Recomendacion {
  if (coberturas.length === 0) {
    throw new Error('No hay coberturas para evaluar.')
  }

  const faltantes = preguntas.filter((p) => !respuestas[p.id])
  if (faltantes.length > 0) {
    throw new Error(`Faltan respuestas: ${faltantes.map((p) => p.id).join(', ')}`)
  }

  const puntos = new Map<string, number>(coberturas.map((c) => [c.id, 0]))

  for (const pregunta of preguntas) {
    const regla = reglas[pregunta.id]?.[respuestas[pregunta.id]]
    if (!regla) continue
    for (const [coberturaId, valor] of Object.entries(regla.puntos)) {
      if (puntos.has(coberturaId)) {
        puntos.set(coberturaId, (puntos.get(coberturaId) ?? 0) + valor)
      }
    }
  }

  const ranking: PuntajeCobertura[] = coberturas
    .map((cobertura, orden) => ({ cobertura, puntos: puntos.get(cobertura.id) ?? 0, orden }))
    .sort((a, b) => b.puntos - a.puntos || b.orden - a.orden)
    .map(({ cobertura, puntos }) => ({ cobertura, puntos }))

  const ganadora = ranking[0].cobertura

  const aporte = (regla: Regla) => regla.puntos[ganadora.id] ?? 0
  const motivos = preguntas
    .map((pregunta) => reglas[pregunta.id]?.[respuestas[pregunta.id]])
    .filter((regla): regla is Regla => regla !== undefined && aporte(regla) > 0)
    .sort((a, b) => aporte(b) - aporte(a))
    .slice(0, MAX_MOTIVOS)
    .map((regla) => regla.motivo)

  const segunda = ranking[1]
  const alternativa = segunda && segunda.puntos > 0 ? segunda.cobertura : null

  return { cobertura: ganadora, motivos, alternativa, ranking }
}

/** Atajo para usar el motor con los datos de un ramo. */
export function recomendarPorRamo(ramo: RamoId, respuestas: Respuestas): Recomendacion {
  return recomendar(respuestas, fuentesDeRamo(ramo))
}
