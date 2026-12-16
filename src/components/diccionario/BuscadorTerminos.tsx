import { Search, X } from 'lucide-react'

interface BuscadorProps {
  valor: string
  onCambiar: (valor: string) => void
}

export function BuscadorTerminos({ valor, onCambiar }: BuscadorProps) {
  return (
    <div className="relative">
      <label htmlFor="buscar-termino" className="sr-only">
        Buscar un término
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400"
        aria-hidden
      />
      <input
        id="buscar-termino"
        type="search"
        value={valor}
        onChange={(e) => onCambiar(e.target.value)}
        placeholder="Buscá un término: franquicia, granizo, preexistencia…"
        autoComplete="off"
        className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pr-12 pl-12 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-marca-600 focus:ring-4 focus:ring-marca-100 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {valor && (
        <button
          type="button"
          onClick={() => onCambiar('')}
          className="absolute top-1/2 right-3 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Borrar búsqueda"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      )}
    </div>
  )
}
