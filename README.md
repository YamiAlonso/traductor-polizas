# La Posta del Seguro 🛡️

> Qué seguro te conviene y qué dice realmente tu póliza, explicado en criollo.

Aplicación web que ayuda a cualquier persona en Argentina a **elegir una cobertura de seguro** (Auto, Hogar o Viaje) y a **entender la letra chica** de su póliza, sin tecnicismos.

**👉 [Probala online](https://yamialonso.github.io/traductor-polizas/)**

![Resultado del recomendador en escritorio](docs/escritorio-resultado.png)

<table>
  <tr>
    <td align="center"><img src="docs/mobile-pregunta.png" alt="Pregunta del simulador en mobile" width="240"></td>
    <td align="center"><img src="docs/mobile-resultado.png" alt="Recomendación en mobile" width="240"></td>
    <td align="center"><img src="docs/mobile-diccionario.png" alt="Diccionario de letra chica en mobile" width="240"></td>
  </tr>
  <tr>
    <td align="center"><sub>Una pregunta por pantalla</sub></td>
    <td align="center"><sub>Recomendación con motivos</sub></td>
    <td align="center"><sub>Diccionario de letra chica</sub></td>
  </tr>
</table>

---

## El problema

Contratar un seguro en Argentina suele ser un acto de fe:

- Las pólizas están escritas en lenguaje legal ("*se considera destrucción total cuando el costo de reparación iguala o supera el 80%...*").
- Las coberturas tienen nombres parecidos que esconden diferencias enormes (¿Terceros Completo o Terceros Completo *Full*?).
- La gente descubre qué no le cubría el seguro **recién cuando tiene un siniestro**.

**La Posta del Seguro** ataca ese problema en dos frentes:

| Sección | Qué hace |
|---|---|
| **Qué me conviene** (recomendador) | 4 preguntas simples → cobertura recomendada, por qué te conviene en tu caso y qué 3 cosas revisar antes de firmar. |
| **Letra chica** (diccionario) | 27 términos reales del mercado asegurador argentino, cada uno con su definición técnica, su traducción "en criollo" y un ejemplo con números. |

Las dos secciones están conectadas: desde el resultado del recomendador podés tocar los términos que vas a encontrar en esa póliza y saltar directo a su explicación.

## Stack

| Herramienta | Para qué |
|---|---|
| [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) | UI tipada y componentes simples |
| [Vite](https://vite.dev) | Dev server y build |
| [Tailwind CSS v4](https://tailwindcss.com) | Estilos *mobile-first* con tokens de diseño propios |
| [Lucide React](https://lucide.dev) | Íconos |
| [Vitest](https://vitest.dev) | Tests de la lógica de negocio y de integridad de datos |
| [Oxlint](https://oxc.rs) | Linter |
| GitHub Actions + GitHub Pages | Deploy automático en cada push a `main` |

**Sin backend ni base de datos:** todo el contenido vive en archivos TypeScript tipados dentro de `src/data/`.

## Cómo correrlo localmente

Requisitos: **Node.js 22.12 o superior**.

```bash
git clone https://github.com/<tu-usuario>/traductor-polizas.git
cd traductor-polizas
npm install
npm run dev
```

Abrí la URL que muestra la consola (por defecto `http://localhost:5173/traductor-polizas/`).

| Script | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm test` | Corre los tests una vez |
| `npm run test:watch` | Tests en modo watch |
| `npm run lint` | Linter |
| `npm run build` | Chequeo de tipos + build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción localmente |

## Arquitectura

```
src/
├── data/                  # CONTENIDO: sólo datos, sin React ni lógica
│   ├── ramos.ts           # Auto / Hogar / Viaje
│   ├── preguntas.ts       # 4 preguntas por ramo
│   ├── coberturas.ts      # Catálogo: qué incluye, por qué, checklist, términos relacionados
│   ├── reglas.ts          # Matriz de reglas: puntos que suma cada respuesta
│   └── diccionario.ts     # Términos: técnica / en criollo / ejemplo
├── lib/                   # LÓGICA: funciones puras, testeables sin UI
│   ├── recomendador.ts    # Respuestas → recomendación + motivos
│   └── buscador.ts        # Búsqueda sin tildes + filtro por categoría
├── types/                 # Tipos compartidos entre datos, lógica y UI
├── components/
│   ├── layout/            # Header (navegación) y Footer (aviso legal)
│   ├── simulador/         # Wizard paso a paso y pantalla de resultado
│   ├── diccionario/       # Buscador, filtros y tarjetas de términos
│   └── ui/                # Button, Card, Badge, íconos
├── App.tsx                # Navegación entre secciones (vía hash de la URL)
└── index.css              # Tailwind + tokens de marca
tests/                     # Tests de lógica e integridad de datos
```

El código está separado en tres capas, cada una con una sola responsabilidad:

```
  data/  ──►  lib/  ──►  components/
 (qué se     (cómo se     (cómo se
   dice)      decide)       muestra)
```

### Cómo decide el recomendador

En vez de un árbol de `if/else`, el recomendador usa una **matriz de puntajes declarativa** (`src/data/reglas.ts`). Cada opción de respuesta suma puntos a una o más coberturas y trae un motivo en lenguaje simple:

```ts
// "¿Dónde duerme el auto?" → "Siempre en la calle"
calle: {
  puntos: { 'auto-tcf': 3, 'auto-tr': 1 },
  motivo: 'Al dormir en la calle, el granizo, los vidrios rotos y las cerraduras forzadas son los riesgos más probables.',
},
```

El motor (`src/lib/recomendador.ts`) es una función pura que:

1. Suma los puntos de las 4 respuestas para cada cobertura del ramo.
2. Elige la de mayor puntaje. **Ante un empate gana la más protectora**, para no recomendar de menos.
3. Devuelve los motivos de las respuestas que más pesaron en la elección, la segunda opción como alternativa y el ranking completo.

**Ventaja:** ajustar criterios, sumar una pregunta o un ramo nuevo es editar datos, no tocar componentes ni lógica.

### Tests de integridad

Como los datos se relacionan entre sí por ids, `tests/datos.test.ts` verifica que:

- cada opción de cada pregunta tenga su regla (y que no haya reglas huérfanas);
- cada regla apunte a coberturas que existen en ese ramo;
- cada término relacionado de una cobertura exista en el diccionario;
- **cada cobertura pueda ganar en al menos un escenario**: el test recorre todas las combinaciones posibles de respuestas, así ninguna opción queda inalcanzable por una matriz mal calibrada.

### Decisiones de diseño

- **Mobile-first:** la mayoría de las personas va a consultar esto desde el celular, en el momento en que le pasan una cotización.
- **Una pregunta por pantalla**, con opciones grandes que avanzan con un solo toque y botón para volver.
- **Navegación por hash** (`#diccionario`) en lugar de un router: links compartibles y botón "atrás" funcionando, sin configuración extra en GitHub Pages.
- **Accesibilidad:** HTML semántico (`fieldset`/`legend`, `aria-pressed`, `aria-current`, `progressbar`, `aria-live` en resultados), foco visible y respeto por `prefers-reduced-motion`.

## Deploy

El workflow `.github/workflows/deploy.yml` corre los tests, compila y publica en GitHub Pages en cada push a `main`.

Para activarlo por primera vez: en el repositorio, **Settings → Pages → Source: GitHub Actions**.

> Si el repositorio tiene otro nombre, actualizá `base` en `vite.config.ts` para que coincida (`/<nombre-del-repo>/`).

## Próximos pasos

- [ ] Más ramos: Vida, Moto, Bici, Celular.
- [ ] Compartir el resultado por WhatsApp.
- [ ] "Traductor" de párrafos: pegar una cláusula y resaltar los términos del diccionario.
- [ ] Modo oscuro.

## Aviso

Este proyecto es **educativo y orientativo**. No es una aseguradora ni reemplaza el asesoramiento de un productor asesor de seguros matriculado ante la [Superintendencia de Seguros de la Nación](https://www.argentina.gob.ar/superintendencia-de-seguros). Los montos de los ejemplos son ilustrativos.
