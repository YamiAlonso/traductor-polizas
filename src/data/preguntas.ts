import type { Pregunta, RamoId } from '../types'

/**
 * Cuatro preguntas por ramo. Los ids de pregunta y opción se usan como
 * claves en `reglas.ts`: si agregás una opción acá, agregale su regla allá
 * (hay un test que lo verifica).
 */
export const PREGUNTAS: Record<RamoId, Pregunta[]> = {
  auto: [
    {
      id: 'antiguedad',
      titulo: '¿Qué antigüedad tiene tu auto?',
      ayuda: 'Cuanto más viejo, menos vale y menos sentido tiene pagar por daños propios.',
      opciones: [
        { id: '0-5', etiqueta: 'Hasta 5 años', detalle: '0 km o casi nuevo' },
        { id: '6-10', etiqueta: 'Entre 6 y 10 años' },
        { id: '10+', etiqueta: 'Más de 10 años' },
      ],
    },
    {
      id: 'guarda',
      titulo: '¿Dónde duerme el auto?',
      ayuda: 'En la calle está más expuesto a granizo, robo de partes y vandalismo.',
      opciones: [
        { id: 'cochera', etiqueta: 'En cochera o garage cerrado' },
        { id: 'mixto', etiqueta: 'A veces en cochera, a veces en la calle' },
        { id: 'calle', etiqueta: 'Siempre en la calle' },
      ],
    },
    {
      id: 'uso',
      titulo: '¿Cuánto lo usás?',
      opciones: [
        { id: 'ocasional', etiqueta: 'Poco', detalle: 'Fines de semana y trámites' },
        { id: 'diario', etiqueta: 'Todos los días', detalle: 'Ciudad, ir y volver del trabajo' },
        { id: 'intensivo', etiqueta: 'Mucho', detalle: 'Rutas, viajes largos o lo uso para trabajar' },
      ],
    },
    {
      id: 'bolsillo',
      titulo: 'Si chocás y es tu culpa, ¿cómo pagarías el arreglo de tu auto?',
      ayuda: 'Pensá en un arreglo de chapa y pintura importante.',
      opciones: [
        { id: 'podria', etiqueta: 'Lo pago sin drama', detalle: 'Tengo ahorros para eso' },
        { id: 'duele', etiqueta: 'Me cuesta, pero lo resuelvo' },
        { id: 'imposible', etiqueta: 'Me desarma el presupuesto', detalle: 'No podría afrontarlo' },
      ],
    },
  ],

  hogar: [
    {
      id: 'vivienda',
      titulo: '¿En qué tipo de vivienda vivís?',
      opciones: [
        { id: 'depto', etiqueta: 'Departamento' },
        { id: 'casa-urbana', etiqueta: 'Casa o PH en zona urbana' },
        { id: 'casa-patio', etiqueta: 'Casa con patio o jardín', detalle: 'Barrio abierto, country o zona más aislada' },
      ],
    },
    {
      id: 'tenencia',
      titulo: '¿Cuál es tu situación con la vivienda?',
      ayuda: 'Cambia qué tenés que asegurar: el edificio, lo que hay adentro o las dos cosas.',
      opciones: [
        { id: 'propietario', etiqueta: 'Soy dueño/a y vivo ahí' },
        { id: 'inquilino', etiqueta: 'Alquilo' },
        { id: 'dueno-alquila', etiqueta: 'Soy dueño/a, pero la alquilo a otra persona' },
      ],
    },
    {
      id: 'contenido',
      titulo: '¿Cuánto vale lo que hay adentro?',
      opciones: [
        { id: 'basico', etiqueta: 'Lo básico', detalle: 'Muebles y electrodomésticos comunes' },
        { id: 'medio', etiqueta: 'Bastante', detalle: 'Smart TV, consola, electrodomésticos de buena gama' },
        { id: 'alto', etiqueta: 'Mucho', detalle: 'Notebooks, equipos de trabajo, bicis, objetos de valor' },
      ],
    },
    {
      id: 'preocupacion',
      titulo: '¿Qué es lo que más te preocupa?',
      opciones: [
        { id: 'fuego-agua', etiqueta: 'Un incendio, un cortocircuito o un caño roto' },
        { id: 'robo', etiqueta: 'Que me roben' },
        { id: 'todo', etiqueta: 'Quiero estar cubierto/a ante casi todo' },
      ],
    },
  ],

  viaje: [
    {
      id: 'destino',
      titulo: '¿A dónde viajás?',
      ayuda: 'La medicina privada en el exterior puede costar fortunas, sobre todo en algunos países.',
      opciones: [
        { id: 'argentina', etiqueta: 'Dentro de Argentina' },
        { id: 'latam', etiqueta: 'Países limítrofes o Latinoamérica' },
        { id: 'europa', etiqueta: 'Europa' },
        { id: 'eeuu', etiqueta: 'Estados Unidos, Canadá u otro destino caro' },
      ],
    },
    {
      id: 'duracion',
      titulo: '¿Cuánto dura el viaje?',
      opciones: [
        { id: 'corto', etiqueta: 'Hasta 10 días' },
        { id: 'medio', etiqueta: 'Entre 11 y 30 días' },
        { id: 'largo', etiqueta: 'Más de 30 días' },
      ],
    },
    {
      id: 'salud',
      titulo: '¿Alguien del grupo tiene una condición de salud previa o más de 70 años?',
      ayuda: 'Si se dan las dos cosas, elegí la primera opción que aplique.',
      opciones: [
        { id: 'no', etiqueta: 'No' },
        { id: 'preexistencia', etiqueta: 'Sí, una condición crónica', detalle: 'Hipertensión, diabetes, asma, etc.' },
        { id: 'edad', etiqueta: 'Sí, alguien tiene más de 70 años' },
      ],
    },
    {
      id: 'actividades',
      titulo: '¿Qué tipo de viaje es?',
      opciones: [
        { id: 'tranquilo', etiqueta: 'Tranquilo', detalle: 'Paseo, ciudad, playa' },
        { id: 'equipaje', etiqueta: 'Con equipaje o tecnología de valor', detalle: 'O con varias escalas' },
        { id: 'aventura', etiqueta: 'Con deportes o aventura', detalle: 'Esquí, buceo, trekking' },
      ],
    },
  ],
}
