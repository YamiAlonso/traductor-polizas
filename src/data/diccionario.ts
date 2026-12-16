import type { CategoriaTermino, Termino } from '../types'

export const CATEGORIAS: { id: CategoriaTermino; nombre: string }[] = [
  { id: 'general', nombre: 'General' },
  { id: 'auto', nombre: 'Auto' },
  { id: 'hogar', nombre: 'Hogar' },
  { id: 'viaje', nombre: 'Viaje' },
]

/**
 * Diccionario de "letra chica". Los montos de los ejemplos son ilustrativos
 * y redondos a propósito: sirven para entender la mecánica, no como cotización.
 */
export const DICCIONARIO: Termino[] = [
  // ───────────────────────── GENERAL ─────────────────────────
  {
    id: 'franquicia',
    termino: 'Franquicia',
    categoria: 'general',
    sinonimos: ['deducible', 'participación del asegurado'],
    tecnica:
      'Monto fijo o porcentaje del daño que queda a cargo del asegurado en cada siniestro. La aseguradora indemniza sólo el excedente.',
    criollo:
      'Es la parte del arreglo que pagás vos siempre. Si el daño es menor a la franquicia, la compañía no pone nada. A mayor franquicia, más barata la cuota.',
    ejemplo:
      'Tenés una franquicia de $500.000 y el arreglo cuesta $1.800.000: vos ponés $500.000 y la compañía $1.300.000. Si el arreglo cuesta $400.000, lo pagás entero vos.',
  },
  {
    id: 'suma-asegurada',
    termino: 'Suma asegurada',
    categoria: 'general',
    sinonimos: ['valor asegurado', 'límite de indemnización'],
    tecnica:
      'Valor máximo que la aseguradora se obliga a pagar en caso de siniestro, declarado en el frente de póliza.',
    criollo:
      'Es el techo: lo máximo que te van a pagar. Si tu auto o tu casa valen más que eso, la diferencia la perdés vos. Con la inflación, conviene revisarla seguido.',
    ejemplo:
      'Tu auto está asegurado por $10.000.000, pero hoy vale $14.000.000. Si te lo roban, te pagan $10.000.000: te faltan $4.000.000 para reponerlo.',
  },
  {
    id: 'infraseguro',
    termino: 'Infraseguro',
    categoria: 'general',
    sinonimos: ['regla proporcional', 'seguro insuficiente'],
    tecnica:
      'Situación en que la suma asegurada es inferior al valor real del bien. Ante un siniestro parcial, se aplica la regla proporcional (Ley de Seguros 17.418, art. 65).',
    criollo:
      'Si aseguraste algo por menos de lo que vale, no sólo cobrás menos en un desastre total: también te pagan menos en un daño parcial, en la misma proporción.',
    ejemplo:
      'Tu casa vale $100.000.000 y la aseguraste por $50.000.000 (la mitad). Un incendio causa daños por $20.000.000: te pagan sólo $10.000.000, la mitad.',
  },
  {
    id: 'premio',
    termino: 'Premio (vs. prima)',
    categoria: 'general',
    sinonimos: ['prima', 'cuota', 'costo del seguro'],
    tecnica:
      'Prima: costo técnico del riesgo. Premio: precio final que paga el asegurado, que incluye la prima más impuestos, tasas y recargos administrativos.',
    criollo:
      'Aunque suene raro, el "premio" no es algo que ganás: es lo que pagás. Es el número que tenés que mirar para comparar precios entre compañías.',
    ejemplo:
      'Una cotización dice "prima $40.000" y otra "premio $48.000". Para comparar bien, pedí el premio de las dos: la primera puede terminar costando $50.000 con impuestos.',
  },
  {
    id: 'carencia',
    termino: 'Carencia',
    categoria: 'general',
    sinonimos: ['período de carencia', 'plazo de espera'],
    tecnica:
      'Período inicial desde la contratación durante el cual determinadas coberturas no tienen vigencia, aunque se pague el premio.',
    criollo:
      'Es un tiempo de espera: pagás desde el día uno, pero algunas cosas recién quedan cubiertas después de unos días o meses. Evita que alguien contrate cuando ve venir el problema.',
    ejemplo:
      'Contratás una póliza con granizo y 15 días de carencia el 1° de noviembre. Si cae piedra el 10 de noviembre, no te cubre. Si cae el 20, sí.',
  },
  {
    id: 'exclusion',
    termino: 'Exclusión',
    categoria: 'general',
    sinonimos: ['riesgo no cubierto', 'exclusiones generales'],
    tecnica:
      'Hecho, circunstancia o bien que la póliza expresamente declara fuera de cobertura, aun cuando el riesgo principal esté cubierto.',
    criollo:
      'Es la lista de "esto no". Es la parte más importante de la letra chica, porque ahí están los casos en los que, aunque pagues, no te van a cubrir.',
    ejemplo:
      'Tu seguro de auto cubre choques, pero excluye manejar alcoholizado. Si chocás con alcohol en sangre, la compañía puede rechazar el reclamo por tu auto.',
  },
  {
    id: 'siniestro',
    termino: 'Siniestro',
    categoria: 'general',
    tecnica:
      'Acaecimiento del hecho previsto en el contrato cuyo riesgo se cubre, que genera la obligación de indemnizar.',
    criollo: 'Es la forma técnica de decir "pasó lo que estaba asegurado": el choque, el robo, el incendio.',
    ejemplo: 'Te roban la bici del balcón y la tenías asegurada: eso es un siniestro, y tenés que denunciarlo.',
  },
  {
    id: 'denuncia-siniestro',
    termino: 'Denuncia de siniestro',
    categoria: 'general',
    sinonimos: ['plazo de denuncia', 'aviso de siniestro'],
    tecnica:
      'El tomador o derechohabiente debe comunicar el siniestro al asegurador dentro de los tres días de conocerlo (Ley de Seguros 17.418, art. 46).',
    criollo:
      'Tenés que avisarle a la compañía rápido, en general dentro de los 3 días. Si te dormís, te pueden complicar o hasta rechazar el reclamo.',
    ejemplo:
      'Chocás un viernes y lo dejás para "cuando tengas tiempo". Si recién avisás 10 días después, la compañía puede cuestionar el pago.',
  },
  {
    id: 'reticencia',
    termino: 'Reticencia',
    categoria: 'general',
    sinonimos: ['falsa declaración', 'declaración inexacta'],
    tecnica:
      'Toda declaración falsa u omisión de circunstancias conocidas por el asegurado que, de haber sido informadas, habrían impedido el contrato o modificado sus condiciones (Ley 17.418, art. 5).',
    criollo:
      'Si al contratar mentís u ocultás algo importante para pagar menos, la compañía puede anular el seguro justo cuando lo necesitás.',
    ejemplo:
      'Declarás que el auto duerme en cochera para que te salga más barato, pero en realidad queda en la calle. Si te lo roban de la vereda, pueden rechazar el pago.',
  },

  // ───────────────────────── AUTO ─────────────────────────
  {
    id: 'responsabilidad-civil',
    termino: 'Responsabilidad Civil',
    categoria: 'auto',
    sinonimos: ['RC', 'daños a terceros', 'seguro obligatorio'],
    tecnica:
      'Cobertura de los daños que el vehículo asegurado cause a terceros, transportados o no, y a sus bienes. Es obligatoria para circular (Ley de Tránsito 24.449, art. 68).',
    criollo:
      'Cubre lo que les rompas a otros: su auto, su casa, o peor, si lastimás a alguien. No cubre nada de tu propio auto. Sin esto no podés circular legalmente.',
    ejemplo:
      'Te distraés y le pegás atrás a otro auto: el arreglo de $2.000.000 del otro lo paga tu seguro. El arreglo de tu auto lo pagás vos.',
  },
  {
    id: 'destruccion-total',
    termino: 'Destrucción total (80%)',
    categoria: 'auto',
    sinonimos: ['pérdida total', 'DT'],
    tecnica:
      'Se considera destrucción total cuando el costo de reparación del vehículo, a valores de mercado, iguala o supera el 80% de su valor de venta al momento del siniestro.',
    criollo:
      'Si arreglar el auto cuesta el 80% o más de lo que vale, la compañía lo da por perdido y te paga su valor. Si cuesta menos, en un Terceros Completo el arreglo es tuyo.',
    ejemplo:
      'Tu auto vale $10.000.000. Arreglarlo cuesta $8.500.000 (85%): es destrucción total y te pagan el auto. Si cuesta $7.000.000 (70%), no llega: con Terceros Completo, no te cubren el arreglo.',
  },
  {
    id: 'robo-parcial',
    termino: 'Robo parcial',
    categoria: 'auto',
    sinonimos: ['robo de partes', 'robo de ruedas', 'robo de accesorios'],
    tecnica:
      'Cobertura del robo de partes fijas del vehículo, sujeta a límites por evento y por vigencia; algunas pólizas excluyen o limitan ruedas y accesorios no originales.',
    criollo:
      'Cubre que te roben pedazos del auto: ruedas, espejos, la batería. Pero suele tener topes: cuántas veces por año y cuánta plata como máximo.',
    ejemplo:
      'Te roban las 4 ruedas. Si tu póliza cubre una reposición de ruedas por año, te las pagan. Si te las vuelven a robar a los 3 meses, la segunda vez va por tu cuenta.',
  },
  {
    id: 'granizo',
    termino: 'Granizo',
    categoria: 'auto',
    sinonimos: ['piedra', 'daño por granizo'],
    tecnica:
      'Cobertura adicional de daños parciales causados por precipitación de granizo, generalmente con límite de indemnización y, en algunos casos, franquicia o carencia.',
    criollo:
      'Cubre las abolladuras que deja una tormenta de piedra. No viene en todos los seguros: es la diferencia clave entre Terceros Completo y Terceros Completo "Full".',
    ejemplo:
      'Una tormenta te deja el capot y el techo abollados: el arreglo sale $1.500.000. Con granizo incluido y tope de $2.000.000, lo cubre la compañía.',
  },
  {
    id: 'cristales',
    termino: 'Cristales y lunetas',
    categoria: 'auto',
    sinonimos: ['parabrisas', 'luneta', 'vidrios'],
    tecnica:
      'Cobertura de rotura de parabrisas, luneta y cristales laterales, con o sin franquicia y con límite de eventos por vigencia.',
    criollo:
      'Cubre si se te rompe un vidrio del auto por una piedra en la ruta o porque te lo rompieron para robar. Fijate si incluye techo solar y espejos.',
    ejemplo:
      'Una piedra en la ruta te raja el parabrisas: cambiarlo sale $800.000. Si tu póliza incluye cristales sin franquicia, no pagás nada.',
  },
  {
    id: 'todo-riesgo',
    termino: 'Todo Riesgo',
    categoria: 'auto',
    sinonimos: ['daños propios', 'cobertura total'],
    tecnica:
      'Cobertura que, además de la Responsabilidad Civil y riesgos de robo e incendio, ampara los daños parciales del vehículo asegurado por accidente, con aplicación de franquicia.',
    criollo:
      'Es la única que te arregla tu propio auto aunque el choque sea tu culpa. Pero ojo: "todo" no es todo. Tiene franquicia y tiene exclusiones.',
    ejemplo:
      'Rayás el auto contra una columna del estacionamiento y el arreglo sale $900.000. Con franquicia de $300.000, vos ponés eso y la compañía $600.000.',
  },

  // ───────────────────────── HOGAR ─────────────────────────
  {
    id: 'valor-a-nuevo',
    termino: 'Valor a nuevo',
    categoria: 'hogar',
    sinonimos: ['reposición a nuevo', 'valor de reposición', 'valor real'],
    tecnica:
      'Modalidad de indemnización que repone el bien por uno nuevo de iguales características, sin deducir depreciación por uso o antigüedad.',
    criollo:
      'Te pagan lo que cuesta comprar uno nuevo hoy, no lo que valía tu aparato usado. Si la póliza dice "valor real", te descuentan el desgaste y cobrás bastante menos.',
    ejemplo:
      'Se te quema la heladera de 6 años. Una nueva cuesta $1.200.000. A valor a nuevo te pagan eso; a valor real te pueden pagar $500.000 por la antigüedad.',
  },
  {
    id: 'primer-riesgo-absoluto',
    termino: 'A primer riesgo absoluto',
    categoria: 'hogar',
    sinonimos: ['primer riesgo'],
    tecnica:
      'Modalidad en la que el asegurador indemniza el daño hasta la suma asegurada, sin aplicar la regla proporcional, aunque el valor total de los bienes sea mayor.',
    criollo:
      'Asegurás un monto fijo (por ejemplo, para robo) y te pagan hasta ese tope sin hacer cuentas de proporción. Es bueno, pero el tope suele ser bajo: revisalo.',
    ejemplo:
      'Tenés robo de contenido a primer riesgo absoluto por $3.000.000 y te roban cosas por $2.000.000: te pagan los $2.000.000 completos, aunque todo lo de tu casa valga $15.000.000.',
  },
  {
    id: 'robo-efraccion',
    termino: 'Robo con efracción',
    categoria: 'hogar',
    sinonimos: ['efracción', 'hurto', 'robo con violencia'],
    tecnica:
      'Robo cometido mediante fuerza en las cosas (rotura de puertas, ventanas o cerraduras) o violencia en las personas. El hurto, sin esas circunstancias, suele estar excluido.',
    criollo:
      'Muchas pólizas sólo pagan si hay señales de que entraron a la fuerza. Si te dejaste la puerta abierta y se llevaron algo sin forzar nada, puede que no te cubran.',
    ejemplo:
      'Te olvidás la ventana abierta y alguien se lleva la notebook sin romper nada. Si tu póliza sólo cubre robo con efracción, no te la pagan.',
  },
  {
    id: 'danos-agua',
    termino: 'Daños por agua',
    categoria: 'hogar',
    sinonimos: ['filtraciones', 'caño roto', 'humedad'],
    tecnica:
      'Cobertura de daños materiales causados por escape, rotura o desborde accidental de instalaciones de agua, excluyendo humedad y filtraciones progresivas.',
    criollo:
      'Cubre si se rompe un caño de golpe y se te arruina el piso o los muebles. No cubre la humedad que viene avanzando hace meses: eso es mantenimiento.',
    ejemplo:
      'Revienta el flexible del lavarropas y se inunda el living: arreglar el piso sale $1.000.000 y lo cubre el seguro. Una mancha de humedad que crece hace un año, no.',
  },
  {
    id: 'responsabilidad-civil-hogar',
    termino: 'Responsabilidad Civil (hogar)',
    categoria: 'hogar',
    sinonimos: ['RC linderos', 'daños a vecinos', 'RC hogar'],
    tecnica:
      'Cobertura de los daños que el asegurado o su grupo familiar causen involuntariamente a terceros o a sus bienes, incluidos los linderos, dentro de la vivienda.',
    criollo:
      'Cubre lo que le rompas a otros desde tu casa: la filtración al vecino de abajo, la maceta que cae a la vereda, el perro que muerde a alguien (según el plan).',
    ejemplo:
      'Se te rebalsa la bañera y le arruinás el techo al vecino de abajo. El arreglo de $1.500.000 lo paga tu seguro, no vos.',
  },

  // ───────────────────────── VIAJE ─────────────────────────
  {
    id: 'tope-cobertura',
    termino: 'Tope de cobertura',
    categoria: 'viaje',
    sinonimos: ['monto máximo', 'límite global'],
    tecnica:
      'Monto máximo, expresado generalmente en dólares o euros, que la asistencia abonará en concepto de gastos médicos por todo el viaje o por evento.',
    criollo:
      'Es lo máximo que paga la asistencia. Si la cuenta del hospital es más alta, el resto lo pagás vos. En algunos destinos, un tope bajo se agota en una noche.',
    ejemplo:
      'Tu asistencia tiene un tope de USD 30.000 y en Estados Unidos te internan por una apendicitis que cuesta USD 45.000: los USD 15.000 restantes son tuyos.',
  },
  {
    id: 'reintegro',
    termino: 'Reintegro vs. pago directo',
    categoria: 'viaje',
    sinonimos: ['reembolso', 'pago directo'],
    tecnica:
      'Pago directo: la asistencia abona al prestador. Reintegro: el titular adelanta los gastos y luego solicita su devolución presentando comprobantes dentro del plazo previsto.',
    criollo:
      'Con pago directo, no ponés plata. Con reintegro, pagás vos en el momento y después te lo devuelven, si presentás todos los papeles a tiempo.',
    ejemplo:
      'Te atendés en una guardia en Brasil y cuesta USD 400. Si es por reintegro, pagás con tu tarjeta, guardás factura e informe médico, y lo reclamás al volver.',
  },
  {
    id: 'preexistencia',
    termino: 'Enfermedad preexistente',
    categoria: 'viaje',
    sinonimos: ['preexistencias', 'condición previa', 'enfermedad crónica'],
    tecnica:
      'Toda dolencia, enfermedad o condición médica conocida o diagnosticada con anterioridad a la contratación o al inicio del viaje.',
    criollo:
      'Si ya tenías el problema de salud antes de viajar (presión alta, diabetes, asma), la mayoría de las asistencias básicas no te cubren nada relacionado con eso.',
    ejemplo:
      'Sos hipertenso/a y te descompensás en Madrid. Con un plan básico, la asistencia puede negarse a pagar. Con uno que cubre preexistencias, te cubre hasta su tope específico.',
  },
  {
    id: 'requisito-schengen',
    termino: 'Requisito Schengen',
    categoria: 'viaje',
    sinonimos: ['Schengen', 'Europa', '30.000 euros'],
    tecnica:
      'Los países del espacio Schengen exigen a los visitantes un seguro médico de viaje con cobertura mínima de €30.000, válido en todo el territorio Schengen y durante toda la estadía.',
    criollo:
      'Para entrar a gran parte de Europa te pueden pedir en migraciones un certificado que diga que tenés al menos €30.000 de cobertura médica. Sin eso, te pueden negar la entrada.',
    ejemplo:
      'Contratás una asistencia de USD 20.000 para ir a Italia. No llega al mínimo de €30.000: en migraciones te lo pueden objetar.',
  },
  {
    id: 'equipaje',
    termino: 'Pérdida de equipaje',
    categoria: 'viaje',
    sinonimos: ['valijas', 'compensación por kilo'],
    tecnica:
      'Compensación complementaria a la de la aerolínea por pérdida definitiva de equipaje despachado, usualmente calculada por kilogramo y con un tope máximo.',
    criollo:
      'Si la aerolínea pierde tu valija, la asistencia te da una plata extra. Pero suele ser un monto por kilo, no lo que realmente valía lo que llevabas.',
    ejemplo:
      'Perdés una valija de 20 kg y tu plan paga USD 40 por kilo con tope de USD 1.000: cobrás USD 800, aunque adentro hubiera una cámara de USD 1.500.',
  },
  {
    id: 'cancelacion-viaje',
    termino: 'Cancelación de viaje',
    categoria: 'viaje',
    sinonimos: ['interrupción de viaje', 'cancelación'],
    tecnica:
      'Reembolso de gastos no recuperables (pasajes, alojamiento) cuando el viaje se cancela antes del inicio por causas taxativamente enumeradas en las condiciones generales.',
    criollo:
      'Te devuelven lo que pagaste si no podés viajar, pero sólo por los motivos que figuran en la lista (enfermedad grave, fallecimiento de un familiar). "Cambié de idea" no cuenta.',
    ejemplo:
      'Pagaste USD 2.000 en pasajes y hotel y te internan una semana antes de viajar. Con cancelación hasta USD 2.500, te devuelven lo que no pudiste recuperar.',
  },
  {
    id: 'deportes-riesgo',
    termino: 'Deportes de riesgo',
    categoria: 'viaje',
    sinonimos: ['deportes', 'actividades de aventura', 'esquí', 'buceo'],
    tecnica:
      'Actividades deportivas o recreativas que implican un riesgo agravado y que se encuentran excluidas salvo contratación expresa de la cobertura adicional.',
    criollo:
      'Si te lesionás esquiando, buceando o haciendo trekking y tu plan no incluye deportes, no te cubren. Fijate que tu deporte esté en la lista, con nombre.',
    ejemplo:
      'Te quebrás la pierna esquiando en Chile y el tratamiento sale USD 6.000. Sin cobertura de deportes, lo pagás entero vos.',
  },
]
