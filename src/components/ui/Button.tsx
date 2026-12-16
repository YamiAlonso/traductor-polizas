import type { ButtonHTMLAttributes } from 'react'
import { cx } from './cx'

type Variante = 'primario' | 'secundario' | 'fantasma'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
}

const ESTILOS: Record<Variante, string> = {
  primario: 'bg-marca-700 text-white shadow-sm hover:bg-marca-800 active:bg-marca-900',
  secundario: 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50',
  fantasma: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
}

export function Button({ variante = 'primario', className, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        ESTILOS[variante],
        className,
      )}
      {...props}
    />
  )
}
