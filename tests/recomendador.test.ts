import { describe, expect, it } from 'vitest'
import { recomendar, recomendarPorRamo } from '../src/lib/recomendador'
import type { FuentesRecomendador } from '../src/lib/recomendador'
import type { Cobertura } from '../src/types'

describe('recomendarPorRamo — escenarios de Auto', () => {
  it('auto nuevo y presupuesto ajustado → Todo Riesgo', () => {
    const r = recomendarPorRamo('auto', {
      antiguedad: '0-5',
      guarda: 'cochera',
      uso: 'diario',
      bolsillo: 'imposible',
    })
    expect(r.cobertura.id).toBe('auto-tr')
    expect(r.motivos.length).toBeGreaterThan(0)
  })

  it('auto de 6-10 años que duerme en la calle → Terceros Completo Full', () => {
    const r = recomendarPorRamo('auto', {
      antiguedad: '6-10',
      guarda: 'calle',
      uso: 'diario',
      bolsillo: 'duele',
    })
    expect(r.cobertura.id).toBe('auto-tcf')
  })

  it('auto viejo, en cochera, poco uso y con ahorros → Responsabilidad Civil', () => {
    const r = recomendarPorRamo('auto', {
      antiguedad: '10+',
      guarda: 'cochera',
      uso: 'ocasional',
      bolsillo: 'podria',
    })
    expect(r.cobertura.id).toBe('auto-rc')
  })
})

describe('recomendarPorRamo — escenarios de Hogar', () => {
  it('dueño que alquila su depto → Incendio', () => {
    const r = recomendarPorRamo('hogar', {
      vivienda: 'depto',
      tenencia: 'dueno-alquila',
      contenido: 'basico',
      preocupacion: 'fuego-agua',
    })
    expect(r.cobertura.id).toBe('hogar-incendio')
  })

  it('inquilino preocupado por robo → Combinado Familiar', () => {
    const r = recomendarPorRamo('hogar', {
      vivienda: 'depto',
      tenencia: 'inquilino',
      contenido: 'medio',
      preocupacion: 'robo',
    })
    expect(r.cobertura.id).toBe('hogar-combinado')
  })

  it('casa con patio y equipos de valor → Integral', () => {
    const r = recomendarPorRamo('hogar', {
      vivienda: 'casa-patio',
      tenencia: 'propietario',
      contenido: 'alto',
      preocupacion: 'todo',
    })
    expect(r.cobertura.id).toBe('hogar-integral')
  })
})

describe('recomendarPorRamo — escenarios de Viaje', () => {
  it('escapada corta dentro del país → Básica', () => {
    const r = recomendarPorRamo('viaje', {
      destino: 'argentina',
      duracion: 'corto',
      salud: 'no',
      actividades: 'tranquilo',
    })
    expect(r.cobertura.id).toBe('viaje-basica')
  })

  it('Europa por unas semanas → Intermedia', () => {
    const r = recomendarPorRamo('viaje', {
      destino: 'europa',
      duracion: 'medio',
      salud: 'no',
      actividades: 'equipaje',
    })
    expect(r.cobertura.id).toBe('viaje-intermedia')
  })

  it('Europa corto y tranquilo: empate que se resuelve hacia la más protectora', () => {
    const r = recomendarPorRamo('viaje', {
      destino: 'europa',
      duracion: 'corto',
      salud: 'no',
      actividades: 'tranquilo',
    })
    expect(r.ranking[0].puntos).toBe(r.ranking[1].puntos)
    expect(r.cobertura.id).toBe('viaje-intermedia')
  })

  it('preexistencias o deportes → Premium', () => {
    const r = recomendarPorRamo('viaje', {
      destino: 'latam',
      duracion: 'corto',
      salud: 'preexistencia',
      actividades: 'aventura',
    })
    expect(r.cobertura.id).toBe('viaje-premium')
  })
})

describe('recomendar — motor genérico', () => {
  const cobertura = (id: string): Cobertura => ({
    id,
    ramo: 'auto',
    nombre: id,
    resumen: '',
    porQue: '',
    incluye: [],
    checklist: ['', '', ''],
    terminosRelacionados: [],
  })

  const fuentes: FuentesRecomendador = {
    preguntas: [
      { id: 'p1', titulo: '', opciones: [{ id: 'a', etiqueta: '' }, { id: 'b', etiqueta: '' }] },
      { id: 'p2', titulo: '', opciones: [{ id: 'a', etiqueta: '' }] },
    ],
    coberturas: [cobertura('baja'), cobertura('alta')],
    reglas: {
      p1: {
        a: { puntos: { baja: 3 }, motivo: 'motivo fuerte' },
        b: { puntos: { alta: 1 }, motivo: 'motivo b' },
      },
      p2: { a: { puntos: { baja: 1, alta: 1 }, motivo: 'motivo leve' } },
    },
  }

  it('ordena los motivos por cuánto aportaron a la ganadora', () => {
    const r = recomendar({ p1: 'a', p2: 'a' }, fuentes)
    expect(r.cobertura.id).toBe('baja')
    expect(r.motivos).toEqual(['motivo fuerte', 'motivo leve'])
    expect(r.alternativa?.id).toBe('alta')
  })

  it('no incluye motivos que no sumaron a la ganadora', () => {
    const r = recomendar({ p1: 'b', p2: 'a' }, fuentes)
    expect(r.cobertura.id).toBe('alta')
    expect(r.motivos).toEqual(['motivo b', 'motivo leve'])
  })

  it('falla si faltan respuestas', () => {
    expect(() => recomendar({ p1: 'a' }, fuentes)).toThrow(/p2/)
  })
})
