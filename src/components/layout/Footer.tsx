import { Info } from 'lucide-react'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl gap-3 px-4 py-8 text-sm text-slate-500">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <p>
          <strong className="font-semibold text-slate-700">La Posta del Seguro</strong> es una
          herramienta educativa y orientativa. No es una aseguradora ni reemplaza el asesoramiento de
          un productor asesor de seguros matriculado ante la Superintendencia de Seguros de la Nación
          (SSN). Los montos de los ejemplos son ilustrativos. Antes de contratar, leé siempre las
          condiciones de tu póliza.
        </p>
      </div>
    </footer>
  )
}
