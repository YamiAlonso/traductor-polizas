import type { Cobertura } from '../types'

/**
 * Catálogo de coberturas. El orden dentro de cada ramo va de menor a mayor
 * protección y se usa para desempatar: ante igual puntaje, el recomendador
 * elige la opción más protectora.
 */
export const COBERTURAS: Cobertura[] = [
  // ───────────────────────── AUTO ─────────────────────────
  {
    id: 'auto-rc',
    ramo: 'auto',
    nombre: 'Responsabilidad Civil',
    resumen: 'El mínimo obligatorio por ley: cubre los daños que le causes a otros.',
    porQue:
      'Si tu auto vale poco y podrías arreglarlo de tu bolsillo, pagar por cubrir daños propios rara vez compensa. Con la RC cumplís la ley y te protegés de lo más caro: tener que pagarle a otra persona por un accidente.',
    incluye: [
      'Daños a otros autos, personas y cosas',
      'Defensa legal si te reclaman',
      'Asistencia mecánica y grúa (según compañía)',
    ],
    checklist: [
      'Fijate el monto máximo de Responsabilidad Civil: un accidente con lesionados puede ser carísimo.',
      'Confirmá si incluye grúa y hasta cuántos kilómetros.',
      'Ojo: si te roban el auto o lo chocás vos, no te cubre nada.',
    ],
    terminosRelacionados: ['responsabilidad-civil', 'siniestro', 'denuncia-siniestro'],
  },
  {
    id: 'auto-tc',
    ramo: 'auto',
    nombre: 'Terceros Completo',
    resumen: 'RC + robo, incendio y destrucción total de tu auto.',
    porQue:
      'Es el equilibrio clásico para autos con algunos años: te cubre los desastres que no podrías afrontar (que te lo roben, se prenda fuego o quede destruido) sin pagar por cada raspón.',
    incluye: [
      'Responsabilidad Civil',
      'Robo e incendio total y parcial',
      'Destrucción total por accidente',
    ],
    checklist: [
      'Revisá que la suma asegurada coincida con el valor real de tu auto hoy.',
      'Preguntá cómo calculan la destrucción total (en general, cuando el arreglo supera el 80% del valor).',
      'Confirmá si el robo parcial incluye ruedas y cuántas veces por año.',
    ],
    terminosRelacionados: ['destruccion-total', 'suma-asegurada', 'robo-parcial'],
  },
  {
    id: 'auto-tcf',
    ramo: 'auto',
    nombre: 'Terceros Completo Full',
    resumen: 'Terceros Completo + granizo, cristales y cerraduras.',
    porQue:
      'Si el auto duerme en la calle o lo usás todos los días, los daños más probables son los chicos: una tormenta de granizo, un vidrio roto, una cerradura forzada. Esta cobertura suma justo eso a un precio bastante menor que un Todo Riesgo.',
    incluye: [
      'Todo lo de Terceros Completo',
      'Daños por granizo',
      'Rotura de cristales, lunetas y parabrisas',
      'Reposición de cerraduras',
    ],
    checklist: [
      'Fijate si el granizo tiene tope de monto o una franquicia propia.',
      'Revisá si hay período de carencia: algunas pólizas no cubren granizo los primeros días.',
      'Confirmá si cristales incluye techo solar y espejos, o sólo parabrisas y luneta.',
    ],
    terminosRelacionados: ['granizo', 'cristales', 'carencia', 'destruccion-total'],
  },
  {
    id: 'auto-tr',
    ramo: 'auto',
    nombre: 'Todo Riesgo con franquicia',
    resumen: 'Cubre también los daños a tu propio auto, aunque el choque sea tu culpa.',
    porQue:
      'Con un auto nuevo o de alto valor, un choque puede salir una fortuna. Si un arreglo grande te desarma el presupuesto, conviene pagar más por mes para que la compañía se haga cargo, aportando vos sólo la franquicia.',
    incluye: [
      'Todo lo de Terceros Completo Full',
      'Daños parciales a tu auto, aunque el choque sea tu culpa',
      'Auto sustituto (en algunos planes)',
    ],
    checklist: [
      'Mirá bien el monto de la franquicia: cuanto más alta, más barata la cuota, pero más ponés en cada choque.',
      'Calculá si te conviene una franquicia fija o un porcentaje del valor del auto.',
      'Confirmá en qué talleres podés arreglarlo y si usan repuestos originales.',
    ],
    terminosRelacionados: ['franquicia', 'todo-riesgo', 'suma-asegurada', 'infraseguro'],
  },

  // ───────────────────────── HOGAR ─────────────────────────
  {
    id: 'hogar-incendio',
    ramo: 'hogar',
    nombre: 'Incendio (edificio)',
    resumen: 'Protege la estructura de la vivienda ante incendio, rayo y explosión.',
    porQue:
      'Es lo esencial cuando lo que más te importa proteger son las paredes: por ejemplo, si sos dueño/a y alquilás la propiedad (lo de adentro es del inquilino) o si lo que tenés adentro vale poco.',
    incluye: [
      'Incendio, rayo y explosión del edificio',
      'Daños por humo',
      'Opcional: Responsabilidad Civil frente a vecinos',
    ],
    checklist: [
      'Asegurá el edificio por su valor de reconstrucción, no por lo que vale en el mercado.',
      'Revisá si incluye daños por agua: un caño roto es más común que un incendio.',
      'Si la alquilás, pedile al inquilino que contrate su propio seguro de contenido y RC.',
    ],
    terminosRelacionados: ['suma-asegurada', 'infraseguro', 'responsabilidad-civil-hogar'],
  },
  {
    id: 'hogar-combinado',
    ramo: 'hogar',
    nombre: 'Combinado Familiar',
    resumen: 'Incendio + robo del contenido + daños a terceros, todo en uno.',
    porQue:
      'Es el seguro de hogar más elegido porque cubre los problemas más frecuentes en un solo paquete. Si alquilás, es ideal: asegurás tus cosas y los daños que puedas causarle al edificio o a los vecinos.',
    incluye: [
      'Incendio de edificio y/o contenido',
      'Robo del contenido',
      'Responsabilidad Civil (por ejemplo, una filtración al vecino)',
      'Cristales y daños por agua (según plan)',
    ],
    checklist: [
      'Fijate si el robo se cubre "a primer riesgo absoluto" y cuál es ese monto.',
      'Confirmá que cubra robo sin violencia (hurto) o sólo con efracción.',
      'Revisá si los electrónicos portátiles (notebook, celular) están incluidos fuera de casa.',
    ],
    terminosRelacionados: ['primer-riesgo-absoluto', 'robo-efraccion', 'danos-agua', 'responsabilidad-civil-hogar'],
  },
  {
    id: 'hogar-integral',
    ramo: 'hogar',
    nombre: 'Integral / Todo Riesgo Hogar',
    resumen: 'La protección más amplia: incluye equipos, objetos de valor y daños accidentales.',
    porQue:
      'Si tenés equipos caros, trabajás desde casa o vivís en una casa más expuesta, el combinado básico se queda corto. El integral suma cobertura para electrónicos (incluso daños accidentales), objetos de valor y montos más altos.',
    incluye: [
      'Todo lo del Combinado Familiar',
      'Todo riesgo para notebooks, celulares y equipos',
      'Reposición a valor a nuevo',
      'Asistencia en el hogar: plomería, cerrajería, electricidad',
    ],
    checklist: [
      'Declará los objetos de valor uno por uno (con factura o foto): si no, pueden quedar afuera.',
      'Confirmá si la reposición es a valor a nuevo o descuentan el desgaste.',
      'Revisá topes por objeto: a veces la notebook está cubierta, pero sólo hasta un monto bajo.',
    ],
    terminosRelacionados: ['valor-a-nuevo', 'primer-riesgo-absoluto', 'exclusion', 'franquicia'],
  },

  // ───────────────────────── VIAJE ─────────────────────────
  {
    id: 'viaje-basica',
    ramo: 'viaje',
    nombre: 'Asistencia básica',
    resumen: 'Cobertura médica de emergencia con un tope moderado.',
    porQue:
      'Para viajes cortos y tranquilos, sobre todo dentro del país o a destinos con salud accesible, una asistencia básica cubre lo importante: atención por accidente o enfermedad repentina, medicamentos y traslados.',
    incluye: [
      'Atención médica por accidente o enfermedad',
      'Medicamentos recetados (con tope)',
      'Traslado sanitario y repatriación',
    ],
    checklist: [
      'Mirá el tope máximo: es lo que la asistencia paga como mucho en total.',
      'Confirmá si pagan directo al hospital o vos pagás y después te reintegran.',
      'Ojo: en general no cubre enfermedades preexistentes ni deportes.',
    ],
    terminosRelacionados: ['tope-cobertura', 'reintegro', 'preexistencia'],
  },
  {
    id: 'viaje-intermedia',
    ramo: 'viaje',
    nombre: 'Asistencia intermedia',
    resumen: 'Tope médico más alto + equipaje + cancelación del viaje.',
    porQue:
      'Para Europa o viajes largos necesitás un tope médico más alto (para entrar al espacio Schengen se exige un mínimo). Además, si llevás equipaje de valor o tenés escalas, suma cobertura por pérdida de valijas y cancelación.',
    incluye: [
      'Tope médico más alto',
      'Pérdida o demora de equipaje',
      'Cancelación o interrupción del viaje',
      'Cumple el requisito Schengen',
    ],
    checklist: [
      'Si vas a Europa, verificá que el certificado diga al menos €30.000 de cobertura médica.',
      'Revisá cómo pagan el equipaje perdido: muchas veces es un monto por kilo, no por lo que valía.',
      'Leé qué motivos de cancelación aceptan (enfermedad, fallecimiento de un familiar, etc.).',
    ],
    terminosRelacionados: ['requisito-schengen', 'equipaje', 'cancelacion-viaje', 'tope-cobertura'],
  },
  {
    id: 'viaje-premium',
    ramo: 'viaje',
    nombre: 'Asistencia premium',
    resumen: 'Tope alto, preexistencias y deportes incluidos.',
    porQue:
      'En Estados Unidos una internación puede costar decenas de miles de dólares. Y si alguien tiene una condición previa, más de 70 años o hace deportes, las asistencias básicas directamente no lo cubren. Acá no conviene ahorrar.',
    incluye: [
      'Tope médico alto',
      'Atención por preexistencias (con tope propio)',
      'Deportes y actividades de riesgo',
      'Equipaje, cancelación y gastos por demora',
    ],
    checklist: [
      'Confirmá el tope específico para preexistencias: suele ser mucho menor que el tope general.',
      'Verificá que el deporte que vas a hacer figure en la lista de actividades cubiertas.',
      'Revisá si hay límite de edad o recargo para mayores de 70.',
    ],
    terminosRelacionados: ['preexistencia', 'deportes-riesgo', 'tope-cobertura', 'exclusion'],
  },
]
