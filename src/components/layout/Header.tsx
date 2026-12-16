import { BookOpen, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react'
import { cx } from '../ui/cx'

export type Seccion = 'simulador' | 'diccionario'

const SECCIONES: { id: Seccion; nombre: string; icono: LucideIcon }[] = [
  { id: 'simulador', nombre: 'Qué me conviene', icono: Sparkles },
  { id: 'diccionario', nombre: 'Letra chica', icono: BookOpen },
]

interface HeaderProps {
  seccion: Seccion
  onCambiar: (seccion: Seccion) => void
}

export function Header({ seccion, onCambiar }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => onCambiar('simulador')}
          className="flex items-center gap-2 self-start rounded-lg text-left"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-marca-700 text-white">
            <ShieldCheck className="h-5 w-5" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-slate-900">
              La Posta del Seguro
            </span>
            <span className="block text-xs text-slate-500">Seguros explicados en criollo</span>
          </span>
        </button>

        <nav aria-label="Secciones" className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          {SECCIONES.map(({ id, nombre, icono: Icono }) => {
            const activa = seccion === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => onCambiar(id)}
                aria-current={activa ? 'page' : undefined}
                className={cx(
                  'flex items-center justify-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold whitespace-nowrap transition-colors sm:px-4',
                  activa ? 'bg-white text-marca-800 shadow-sm' : 'text-slate-600 hover:text-slate-900',
                )}
              >
                <Icono className="h-4 w-4" aria-hidden />
                {nombre}
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
