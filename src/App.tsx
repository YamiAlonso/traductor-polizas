import { useCallback, useEffect, useState } from 'react'
import { Diccionario } from './components/diccionario/Diccionario'
import { Footer } from './components/layout/Footer'
import { Header, type Seccion } from './components/layout/Header'
import { Simulador } from './components/simulador/Simulador'
import type { FiltroCategoria } from './lib/buscador'
import type { Termino } from './types'

const seccionDesdeHash = (): Seccion =>
  window.location.hash === '#diccionario' ? 'diccionario' : 'simulador'

/**
 * La sección activa se refleja en el hash de la URL (#diccionario), así se
 * puede compartir un link directo y el botón "atrás" del navegador funciona,
 * sin necesitar un router ni configuración extra en GitHub Pages.
 */
function useSeccion() {
  const [seccion, setSeccion] = useState<Seccion>(seccionDesdeHash)

  useEffect(() => {
    const alCambiar = () => setSeccion(seccionDesdeHash())
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  const cambiar = useCallback((nueva: Seccion) => {
    window.location.hash = nueva === 'diccionario' ? 'diccionario' : ''
    setSeccion(nueva)
    window.scrollTo({ top: 0 })
  }, [])

  return [seccion, cambiar] as const
}

export default function App() {
  const [seccion, cambiarSeccion] = useSeccion()
  const [consulta, setConsulta] = useState('')
  const [categoria, setCategoria] = useState<FiltroCategoria>('todas')

  const verTermino = useCallback(
    (termino: Termino) => {
      setConsulta(termino.termino)
      setCategoria('todas')
      cambiarSeccion('diccionario')
    },
    [cambiarSeccion],
  )

  return (
    <div className="flex min-h-svh flex-col">
      <Header seccion={seccion} onCambiar={cambiarSeccion} />

      {/* Ambas secciones quedan montadas para no perder el progreso al ir y volver. */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-12">
        <div hidden={seccion !== 'simulador'}>
          <Simulador onVerTermino={verTermino} />
        </div>
        <div hidden={seccion !== 'diccionario'}>
          <Diccionario
            consulta={consulta}
            categoria={categoria}
            onConsulta={setConsulta}
            onCategoria={setCategoria}
          />
        </div>
      </main>

      <Footer />
    </div>
  )
}
