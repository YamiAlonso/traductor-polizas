import { describe, expect, it } from 'vitest'
import { COBERTURAS } from '../src/data/coberturas'
import { DICCIONARIO } from '../src/data/diccionario'
import { PREGUNTAS } from '../src/data/preguntas'
import { RAMOS } from '../src/data/ramos'
import { REGLAS } from '../src/data/reglas'

/**
 * Tests de integridad: los datos viven en archivos separados y se referencian
 * por id. Estos tests evitan que un typo rompa el recomendador en silencio.
 */
describe('integridad de los datos', () => {
  const idsTerminos = new Set(DICCIONARIO.map((t) => t.id))

  for (const ramo of RAMOS) {
    describe(ramo.nombre, () => {
      const idsCoberturas = new Set(
        COBERTURAS.filter((c) => c.ramo === ramo.id).map((c) => c.id),
      )

      it('tiene exactamente 4 preguntas', () => {
        expect(PREGUNTAS[ramo.id]).toHaveLength(4)
      })

      it('cada opción tiene una regla, y cada regla apunta a coberturas del ramo', () => {
        for (const pregunta of PREGUNTAS[ramo.id]) {
          for (const opcion of pregunta.opciones) {
            const regla = REGLAS[ramo.id][pregunta.id]?.[opcion.id]
            expect(regla, `${pregunta.id}/${opcion.id}`).toBeDefined()
            expect(regla.motivo.length).toBeGreaterThan(0)
            for (const coberturaId of Object.keys(regla.puntos)) {
              expect(idsCoberturas.has(coberturaId), coberturaId).toBe(true)
            }
          }
        }
      })

      it('no hay reglas huérfanas (para preguntas u opciones inexistentes)', () => {
        for (const [preguntaId, opciones] of Object.entries(REGLAS[ramo.id])) {
          const pregunta = PREGUNTAS[ramo.id].find((p) => p.id === preguntaId)
          expect(pregunta, preguntaId).toBeDefined()
          for (const opcionId of Object.keys(opciones)) {
            expect(pregunta!.opciones.some((o) => o.id === opcionId), opcionId).toBe(true)
          }
        }
      })

      it('cada cobertura puede ganar en algún escenario', () => {
        // Recorre todas las combinaciones posibles de respuestas.
        const preguntas = PREGUNTAS[ramo.id]
        const ganadoras = new Set<string>()
        const recorrer = (i: number, puntos: Record<string, number>) => {
          if (i === preguntas.length) {
            const orden = [...idsCoberturas]
            const max = Math.max(...orden.map((id) => puntos[id] ?? 0))
            // desempate hacia la más protectora (última en el catálogo)
            const ganadora = orden.filter((id) => (puntos[id] ?? 0) === max).at(-1)!
            ganadoras.add(ganadora)
            return
          }
          for (const opcion of preguntas[i].opciones) {
            const siguiente = { ...puntos }
            for (const [id, v] of Object.entries(REGLAS[ramo.id][preguntas[i].id][opcion.id].puntos)) {
              siguiente[id] = (siguiente[id] ?? 0) + v
            }
            recorrer(i + 1, siguiente)
          }
        }
        recorrer(0, {})
        expect([...ganadoras].sort()).toEqual([...idsCoberturas].sort())
      })
    })
  }

  it('los ids del diccionario son únicos', () => {
    expect(idsTerminos.size).toBe(DICCIONARIO.length)
  })

  it('los términos relacionados de cada cobertura existen en el diccionario', () => {
    for (const cobertura of COBERTURAS) {
      for (const id of cobertura.terminosRelacionados) {
        expect(idsTerminos.has(id), `${cobertura.id} → ${id}`).toBe(true)
      }
    }
  })
})
