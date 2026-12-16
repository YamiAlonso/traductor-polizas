import type { MatrizReglas, RamoId } from '../types'

/**
 * Matriz de reglas del recomendador.
 *
 * Cada opción de cada pregunta suma puntos a una o más coberturas del ramo
 * y aporta un motivo en lenguaje simple. El recomendador suma los puntos y
 * elige la cobertura con mayor puntaje (ver `src/lib/recomendador.ts`).
 *
 * Escala orientativa: 1 = leve inclinación · 2 = inclinación clara · 3 = factor decisivo.
 */
export const REGLAS: Record<RamoId, MatrizReglas> = {
  auto: {
    antiguedad: {
      '0-5': {
        puntos: { 'auto-tr': 3, 'auto-tcf': 1 },
        motivo: 'Tu auto es nuevo o casi nuevo: vale mucho y cualquier choque sale caro de arreglar.',
      },
      '6-10': {
        puntos: { 'auto-tcf': 3, 'auto-tc': 1, 'auto-tr': 1 },
        motivo: 'Con 6 a 10 años, tu auto todavía vale bastante, pero un Todo Riesgo empieza a salir caro en relación a su valor.',
      },
      '10+': {
        puntos: { 'auto-tc': 3, 'auto-rc': 3, 'auto-tcf': 1 },
        motivo: 'Con más de 10 años, el valor del auto baja y pagar por cubrir cada daño propio deja de compensar.',
      },
    },
    guarda: {
      cochera: {
        puntos: { 'auto-tc': 1, 'auto-rc': 1 },
        motivo: 'Al dormir en cochera, el riesgo de granizo, vandalismo y robo de partes es mucho menor.',
      },
      mixto: {
        puntos: { 'auto-tcf': 2, 'auto-tr': 1 },
        motivo: 'Como a veces queda en la calle, conviene estar cubierto ante granizo y roturas de cristales.',
      },
      calle: {
        puntos: { 'auto-tcf': 3, 'auto-tr': 1 },
        motivo: 'Al dormir en la calle, el granizo, los vidrios rotos y las cerraduras forzadas son los riesgos más probables.',
      },
    },
    uso: {
      ocasional: {
        puntos: { 'auto-rc': 1, 'auto-tc': 1 },
        motivo: 'Lo usás poco, así que la probabilidad de un choque es baja.',
      },
      diario: {
        puntos: { 'auto-tcf': 1, 'auto-tr': 1 },
        motivo: 'Usarlo todos los días en la ciudad aumenta las chances de golpes y roces.',
      },
      intensivo: {
        puntos: { 'auto-tr': 2, 'auto-tcf': 1 },
        motivo: 'Con muchos kilómetros en ruta o por trabajo, aumenta el riesgo de un choque. Si lo usás para trabajar (por ejemplo, con apps), avisale a la aseguradora: el uso comercial suele requerir otra póliza.',
      },
    },
    bolsillo: {
      podria: {
        puntos: { 'auto-rc': 2, 'auto-tc': 1 },
        motivo: 'Podrías pagar un arreglo de tu bolsillo, así que no hace falta trasladarle ese riesgo a la aseguradora.',
      },
      duele: {
        puntos: { 'auto-tcf': 2, 'auto-tc': 1 },
        motivo: 'Un arreglo te pega pero no te hunde: conviene cubrir los imprevistos frecuentes sin pagar de más.',
      },
      imposible: {
        puntos: { 'auto-tr': 3 },
        motivo: 'Un arreglo grande te desarmaría el presupuesto, así que conviene que lo pague la compañía y vos sólo pongas la franquicia.',
      },
    },
  },

  hogar: {
    vivienda: {
      depto: {
        puntos: { 'hogar-combinado': 2, 'hogar-incendio': 1 },
        motivo: 'En un departamento, el riesgo de robo es menor, pero una filtración al vecino de abajo es un clásico.',
      },
      'casa-urbana': {
        puntos: { 'hogar-combinado': 3 },
        motivo: 'Una casa o PH tiene más accesos que un departamento, así que conviene cubrir robo además de incendio.',
      },
      'casa-patio': {
        puntos: { 'hogar-integral': 2, 'hogar-combinado': 1 },
        motivo: 'Una casa con patio o más aislada está más expuesta: robo, tormentas y daños en el exterior.',
      },
    },
    tenencia: {
      propietario: {
        puntos: { 'hogar-combinado': 1, 'hogar-integral': 1 },
        motivo: 'Como sos dueño/a y vivís ahí, te conviene proteger tanto el edificio como lo que hay adentro.',
      },
      inquilino: {
        puntos: { 'hogar-combinado': 2 },
        motivo: 'Al alquilar, el edificio lo asegura el dueño: a vos te toca cubrir tus cosas y los daños que puedas causar.',
      },
      'dueno-alquila': {
        puntos: { 'hogar-incendio': 3 },
        motivo: 'Como la alquilás, lo tuyo es el edificio: el contenido es del inquilino, que debería tener su propio seguro.',
      },
    },
    contenido: {
      basico: {
        puntos: { 'hogar-incendio': 2, 'hogar-combinado': 1 },
        motivo: 'Lo que tenés adentro no vale tanto, así que no hace falta pagar por coberturas de contenido muy altas.',
      },
      medio: {
        puntos: { 'hogar-combinado': 2 },
        motivo: 'Tus electrodomésticos y electrónica valen bastante: conviene que el robo del contenido esté cubierto.',
      },
      alto: {
        puntos: { 'hogar-integral': 3 },
        motivo: 'Tenés equipos y objetos de valor que un combinado básico suele cubrir con topes bajos.',
      },
    },
    preocupacion: {
      'fuego-agua': {
        puntos: { 'hogar-incendio': 2, 'hogar-combinado': 1 },
        motivo: 'Lo que más te preocupa es el daño a la estructura, que es justamente el corazón del seguro de incendio.',
      },
      robo: {
        puntos: { 'hogar-combinado': 2, 'hogar-integral': 1 },
        motivo: 'Te preocupa el robo, que el combinado familiar cubre junto con incendio y daños a terceros.',
      },
      todo: {
        puntos: { 'hogar-integral': 3 },
        motivo: 'Querés la protección más amplia posible, incluso ante daños accidentales.',
      },
    },
  },

  viaje: {
    destino: {
      argentina: {
        puntos: { 'viaje-basica': 3 },
        motivo: 'Dentro de Argentina tenés acceso a salud pública y los costos médicos son mucho más bajos que afuera.',
      },
      latam: {
        puntos: { 'viaje-intermedia': 2, 'viaje-basica': 1 },
        motivo: 'En la región la atención privada no es tan cara como en el hemisferio norte, pero sí lo suficiente para necesitar un buen respaldo.',
      },
      europa: {
        puntos: { 'viaje-intermedia': 3 },
        motivo: 'Para entrar a los países del espacio Schengen te exigen una cobertura médica mínima de €30.000.',
      },
      eeuu: {
        puntos: { 'viaje-premium': 3, 'viaje-intermedia': 1 },
        motivo: 'En Estados Unidos la salud es carísima: una sola noche de internación puede superar fácilmente un tope bajo.',
      },
    },
    duracion: {
      corto: {
        puntos: { 'viaje-basica': 1 },
        motivo: 'Al ser un viaje corto, la exposición a imprevistos es menor.',
      },
      medio: {
        puntos: { 'viaje-intermedia': 1 },
        motivo: 'En un viaje de varias semanas aumentan las chances de necesitar atención médica.',
      },
      largo: {
        puntos: { 'viaje-premium': 1, 'viaje-intermedia': 1 },
        motivo: 'En un viaje largo hay más tiempo para que algo pase: un tope alto te da tranquilidad.',
      },
    },
    salud: {
      no: {
        puntos: { 'viaje-basica': 1 },
        motivo: 'Al no haber condiciones de salud previas, una cobertura estándar te cubre bien.',
      },
      preexistencia: {
        puntos: { 'viaje-premium': 3 },
        motivo: 'Las asistencias básicas no cubren enfermedades preexistentes: necesitás un plan que las incluya explícitamente.',
      },
      edad: {
        puntos: { 'viaje-premium': 2, 'viaje-intermedia': 1 },
        motivo: 'A partir de los 70 años muchos planes reducen topes o directamente no aceptan: conviene uno pensado para esa edad.',
      },
    },
    actividades: {
      tranquilo: {
        puntos: { 'viaje-basica': 1 },
        motivo: 'Un viaje tranquilo tiene pocos riesgos extra.',
      },
      equipaje: {
        puntos: { 'viaje-intermedia': 2 },
        motivo: 'Con equipaje de valor o varias escalas, conviene cubrir pérdida o demora de valijas.',
      },
      aventura: {
        puntos: { 'viaje-premium': 3 },
        motivo: 'Los deportes y actividades de riesgo están excluidos en casi todos los planes básicos.',
      },
    },
  },
}
