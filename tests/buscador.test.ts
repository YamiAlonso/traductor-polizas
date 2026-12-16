import { describe, expect, it } from 'vitest'
import { DICCIONARIO } from '../src/data/diccionario'
import { buscarTerminos, normalizar } from '../src/lib/buscador'

describe('normalizar', () => {
  it('quita tildes y pasa a minúsculas', () => {
    expect(normalizar('  Destrucción TOTAL ')).toBe('destruccion total')
  })
})

describe('buscarTerminos', () => {
  it('sin consulta devuelve todo', () => {
    expect(buscarTerminos(DICCIONARIO, '')).toHaveLength(DICCIONARIO.length)
  })

  it('encuentra sin importar tildes ni mayúsculas', () => {
    const r = buscarTerminos(DICCIONARIO, 'DESTRUCCION')
    expect(r[0].id).toBe('destruccion-total')
  })

  it('busca también por sinónimos', () => {
    const r = buscarTerminos(DICCIONARIO, 'deducible')
    expect(r[0].id).toBe('franquicia')
  })

  it('prioriza coincidencias en el título sobre el cuerpo', () => {
    const r = buscarTerminos(DICCIONARIO, 'franquicia')
    expect(r[0].id).toBe('franquicia')
    expect(r.length).toBeGreaterThan(1) // aparece en otros textos también
  })

  it('exige que aparezcan todas las palabras', () => {
    expect(buscarTerminos(DICCIONARIO, 'granizo schengen')).toHaveLength(0)
  })

  it('filtra por categoría', () => {
    const r = buscarTerminos(DICCIONARIO, '', 'viaje')
    expect(r.length).toBeGreaterThan(0)
    expect(r.every((t) => t.categoria === 'viaje')).toBe(true)
  })

  it('combina texto y categoría', () => {
    const r = buscarTerminos(DICCIONARIO, 'responsabilidad', 'hogar')
    expect(r.map((t) => t.id)).toEqual(['responsabilidad-civil-hogar'])
  })
})
