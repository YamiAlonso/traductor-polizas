/** Ramos de seguro que cubre el simulador. */
export type RamoId = 'auto' | 'hogar' | 'viaje'

/** Categorías del diccionario: los tres ramos más los términos generales. */
export type CategoriaTermino = RamoId | 'general'

export interface Ramo {
  id: RamoId
  nombre: string
  descripcion: string
}

export interface Opcion {
  id: string
  etiqueta: string
  detalle?: string
}

export interface Pregunta {
  id: string
  titulo: string
  ayuda?: string
  opciones: Opcion[]
}

export interface Cobertura {
  id: string
  ramo: RamoId
  nombre: string
  /** Una línea que resume la cobertura. */
  resumen: string
  /** Explicación general, en criollo, de para quién es. */
  porQue: string
  incluye: string[]
  /** Exactamente tres puntos clave para revisar antes de firmar. */
  checklist: [string, string, string]
  /** Ids de términos del diccionario que aparecen en este tipo de póliza. */
  terminosRelacionados: string[]
}

/**
 * Efecto de elegir una opción: suma puntos a una o más coberturas
 * y aporta un motivo legible para la persona usuaria.
 */
export interface Regla {
  puntos: Record<string, number>
  motivo: string
}

/** reglas[preguntaId][opcionId] → Regla */
export type MatrizReglas = Record<string, Record<string, Regla>>

/** respuestas[preguntaId] → opcionId */
export type Respuestas = Record<string, string>

export interface PuntajeCobertura {
  cobertura: Cobertura
  puntos: number
}

export interface Recomendacion {
  cobertura: Cobertura
  /** Motivos personalizados según las respuestas, del más al menos relevante. */
  motivos: string[]
  /** Segunda opción más cercana, si existe. */
  alternativa: Cobertura | null
  /** Ranking completo, útil para depurar o mostrar comparaciones. */
  ranking: PuntajeCobertura[]
}

export interface Termino {
  id: string
  termino: string
  categoria: CategoriaTermino
  /** Otras formas en que aparece el término (mejora la búsqueda). */
  sinonimos?: string[]
  /** Cómo aparece en la póliza. */
  tecnica: string
  /** Qué significa para tu bolsillo. */
  criollo: string
  /** Caso concreto con números simples. */
  ejemplo: string
}
