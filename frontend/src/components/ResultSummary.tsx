import type { CompileResult } from '../types/compiler'

interface ResultSummaryProps {
  result: CompileResult | null
}

const ResultSummary = ({ result }: ResultSummaryProps) => {
  if (!result) {
    return (
      <div className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-xs text-slate-400">
        Sin resultados
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-xs text-slate-200">
      <span
        className={`rounded-full px-2 py-1 text-[11px] font-semibold ${
          result.success
            ? 'bg-emerald-500/20 text-emerald-200'
            : 'bg-amber-500/20 text-amber-200'
        }`}
      >
        {result.success ? 'Compilado' : 'Con observaciones'}
      </span>
      <span>Tokens: {result.tokens.length}</span>
      <span>Simbolos: {result.symbols.length}</span>
      <span>Errores: {result.errors.length}</span>
    </div>
  )
}

export default ResultSummary
