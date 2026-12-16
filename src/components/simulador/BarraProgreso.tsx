export function BarraProgreso({ actual, total }: { actual: number; total: number }) {
  const porcentaje = Math.round((actual / total) * 100)
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs font-medium text-slate-500">
        <span>
          Pregunta {actual} de {total}
        </span>
        <span>{porcentaje}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={actual}
        aria-label="Progreso del cuestionario"
        className="h-2 overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-marca-600 transition-[width] duration-300"
          style={{ width: `${porcentaje}%` }}
        />
      </div>
    </div>
  )
}
