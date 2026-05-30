import type { CompilerError } from '../types/compiler'

interface ErrorPanelProps {
  errors: CompilerError[]
}

const ErrorPanel = ({ errors }: ErrorPanelProps) => {
  const hasErrors = errors.length > 0

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Errores detectados</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            hasErrors
              ? 'bg-rose-500/15 text-rose-200'
              : 'bg-emerald-500/15 text-emerald-200'
          }`}
        >
          {hasErrors ? `${errors.length} errores` : 'Sin errores'}
        </span>
      </div>
      {!hasErrors ? (
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-6 text-center text-sm text-emerald-100">
          El análisis terminó sin errores.
        </div>
      ) : (
        <div className="max-h-72 space-y-3 overflow-auto rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 text-sm text-rose-100">
          {errors.map((error, index) => (
            <div
              key={`${error.phase}-${index}`}
              className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2"
            >
              <p className="text-xs uppercase tracking-wide text-rose-200">
                {error.phase}
              </p>
              <p className="mt-1 text-sm text-rose-50">{error.message}</p>
              <p className="mt-1 text-xs text-rose-200">
                Linea {error.line} · Columna {error.column}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ErrorPanel
