import type { CategoriaTermino, Termino } from '../types'

export type FiltroCategoria = CategoriaTermino | 'todas'

/** Pasa a minúsculas y quita tildes, para que "credito" encuentre "crédito". */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

/**
 * Filtra términos por categoría y por texto libre.
 * Los resultados cuyo nombre o sinónimo coincide aparecen antes que los que
 * sólo coinciden en el cuerpo de la explicación.
 */
export function buscarTerminos(
  terminos: Termino[],
  consulta: string,
  categoria: FiltroCategoria = 'todas',
): Termino[] {
  const enCategoria =
    categoria === 'todas' ? terminos : terminos.filter((t) => t.categoria === categoria)

  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean)
  if (palabras.length === 0) return enCategoria

  const puntuados = enCategoria
    .map((termino) => {
      const titulo = normalizar([termino.termino, ...(termino.sinonimos ?? [])].join(' '))
      const cuerpo = normalizar([termino.tecnica, termino.criollo, termino.ejemplo].join(' '))
      let relevancia = 0
      for (const palabra of palabras) {
        if (titulo.includes(palabra)) relevancia += 2
        else if (cuerpo.includes(palabra)) relevancia += 1
        else return null // todas las palabras tienen que aparecer
      }
      return { termino, relevancia }
    })
    .filter((r): r is { termino: Termino; relevancia: number } => r !== null)

  return puntuados.sort((a, b) => b.relevancia - a.relevancia).map((r) => r.termino)
}
